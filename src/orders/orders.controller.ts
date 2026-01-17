import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  Req,
} from '@nestjs/common';
import { OrdersService } from './orders.service';
import { CreateOrderDto } from './dto/create-order.dto';
import { Roles } from '../common/decorators/roles.decorator';
import { PaymentService } from 'src/payments/payment.service';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';

@ApiTags('Orders')
@ApiBearerAuth()
@Controller('orders')
export class OrdersController {
  constructor(private readonly service: OrdersService, 
    private readonly paymentService: PaymentService) { }

  @Post()
  @Roles('USER')
  create(@Req() req, @Body() dto: CreateOrderDto) {
    return this.service.create(req.user.userId, dto);
  }

  @Get()
  @Roles('USER')
  findMine(@Req() req) {
    return this.service.findByUser(req.user.userId);
  }

  @Get(':id')
  findOne(@Req() req, @Param('id') id: string) {
    return this.service.findById(id, req.user);
  }

  @Get('/admin/all')
  @Roles('ADMIN')
  findAll() {
    return this.service.findAll();
  }

  @Post(':id/pay')
  @Roles('USER')
  pay(@Param('id') id: string) {
    return this.paymentService.initiatePayment(id);
  }

}
