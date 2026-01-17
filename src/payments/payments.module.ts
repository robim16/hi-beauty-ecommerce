import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { PaymentService } from './payment.service';
import { WebhookController } from './webhook.controller';
import {
  PaymentEvent,
  PaymentEventSchema,
} from './schemas/payment-event.schema';
import { Order, OrderSchema } from '../orders/schemas/order.schema';
import { S3Service } from '../storage/s3.service';
import { EmailService } from '../notifications/email.service';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: PaymentEvent.name, schema: PaymentEventSchema },
      { name: Order.name, schema: OrderSchema },
    ]),
  ],
  controllers: [WebhookController],
  providers: [PaymentService, S3Service, EmailService],
  exports: [PaymentService],
})
export class PaymentsModule { }
