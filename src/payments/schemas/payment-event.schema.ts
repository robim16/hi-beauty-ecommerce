import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema({ timestamps: true })
export class PaymentEvent extends Document {
  @Prop({ required: true, unique: true })
  eventId: string;

  @Prop({ required: true })
  orderId: string;

  @Prop({ required: true })
  status: string;
}

export const PaymentEventSchema =
  SchemaFactory.createForClass(PaymentEvent);
