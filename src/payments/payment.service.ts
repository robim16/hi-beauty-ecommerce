import {
  BadRequestException,
  Injectable,
  Logger,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Order } from '../orders/schemas/order.schema';
import { OrderStatus } from '../common/enums/order-status.enum';
import { PaymentEvent } from './schemas/payment-event.schema';
import { S3Service } from '../storage/s3.service';
import { EmailService } from '../notifications/email.service';
import { v4 as uuid } from 'uuid';

@Injectable()
export class PaymentService {
  private readonly logger = new Logger(PaymentService.name);

  constructor(
    @InjectModel(Order.name) private orderModel: Model<Order>,
    @InjectModel(PaymentEvent.name)
    private paymentEventModel: Model<PaymentEvent>,
    private s3Service: S3Service,
    private emailService: EmailService,
  ) { }

  async initiatePayment(orderId: string) {
    const order = await this.orderModel.findById(orderId);
    if (!order) throw new BadRequestException('Order not found');

    if (order.status !== OrderStatus.CREATED) {
      throw new BadRequestException('Order cannot be paid');
    }

    order.status = OrderStatus.PAYMENT_PENDING;
    await order.save();

    return {
      transactionId: uuid(),
      amount: order.total,
      currency: 'USD',
      webhookUrl: '/payments/webhook',
    };
  }

  async processWebhook(event: any) {
    const { eventId, orderId, status } = event;

    const alreadyProcessed =
      await this.paymentEventModel.findOne({ eventId });

    if (alreadyProcessed) {
      this.logger.warn(`Duplicate event ${eventId}`);
      return { ignored: true };
    }

    await this.paymentEventModel.create({
      eventId,
      orderId,
      status,
    });

    const order = await this.orderModel.findById(orderId);
    if (!order) return;

    if (status === 'PAID') {
      order.status = OrderStatus.PAID;


      const receipt = {
        orderId: order.id,
        total: order.total,
        paidAt: new Date(),
      };

      const s3Key = await this.s3Service.uploadReceipt(
        order.id,
        receipt,
      );

      order.receiptS3Key = s3Key;


      this.emailService
        .sendPaymentConfirmation(order)
        .catch((err) =>
          this.logger.error('Email error', err),
        );
    } else {
      order.status = OrderStatus.FAILED;
    }

    await order.save();
  }
}
