import { Injectable, Logger } from '@nestjs/common';
import * as nodemailer from 'nodemailer';

@Injectable()
export class EmailService {
  private logger = new Logger(EmailService.name);

  private transporter = nodemailer.createTransport({
    jsonTransport: true, 
  });

  async sendPaymentConfirmation(order: any) {
    await this.transporter.sendMail({
      to: 'user@test.com',
      subject: 'Payment confirmed',
      text: `Your order ${order.id} has been paid successfully`,
    });

    this.logger.log(`Email sent for order ${order.id}`);
  }
}
