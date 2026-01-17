import {
  Body,
  Controller,
  Headers,
  Post,
  UnauthorizedException,
} from '@nestjs/common';
import { createHmac } from 'crypto';
import { ConfigService } from '@nestjs/config';
import { PaymentService } from './payment.service';
import { Public } from '../common/decorators/public.decorator';
import { ApiTags } from '@nestjs/swagger';


@ApiTags('Payments')
@Controller('payments')
export class WebhookController {
  constructor(
    private config: ConfigService,
    private paymentService: PaymentService,
  ) {}

  @Post('webhook')
  @Public()
  async webhook(
    @Body() body: any,
    @Headers('x-signature') signature: string,
  ) {
    const secret = this.config.get('webhook.secret');

    const expected = createHmac('sha256', secret)
      .update(JSON.stringify(body))
      .digest('hex');

    if (signature !== expected) {
      throw new UnauthorizedException('Invalid signature');
    }

    await this.paymentService.processWebhook(body);

    return { received: true };
  }
}
