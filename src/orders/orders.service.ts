import {
    BadRequestException,
    ForbiddenException,
    Injectable,
    NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Order, OrderItem } from './schemas/order.schema';
import { CreateOrderDto } from './dto/create-order.dto';
import { Product } from '../products/schemas/product.schema';
import { OrderStatus } from '../common/enums/order-status.enum';

@Injectable()
export class OrdersService {
    constructor(
        @InjectModel(Order.name) private orderModel: Model<Order>,
        @InjectModel(Product.name) private productModel: Model<Product>,
    ) { }

    async create(userId: string, dto: CreateOrderDto) {
        if (!dto.items.length) {
            throw new BadRequestException('Order must have items');
        }

        let subtotal = 0;
        const items: OrderItem[] = [];


        for (const item of dto.items) {
            const product = await this.productModel.findOne({
                _id: item.productId,
                isActive: true,
            });

            if (!product) {
                throw new NotFoundException('Product not found');
            }

            if (product.stock < item.quantity) {
                throw new BadRequestException(
                    `Not enough stock for ${product.name}`,
                );
            }

            const itemSubtotal = product.price * item.quantity;
            subtotal += itemSubtotal;

            items.push({
                productId: product._id,
                name: product.name,
                price: product.price,
                quantity: item.quantity,
                subtotal: itemSubtotal,
            });
        }

        const order = await this.orderModel.create({
            userId: new Types.ObjectId(userId),
            items,
            subtotal,
            total: subtotal,
            status: OrderStatus.CREATED,
        });

        return order;
    }

    async findByUser(userId: string) {
        return this.orderModel.find({ userId });
    }

    async findById(id: string, requester: any) {
        const order = await this.orderModel.findById(id);
        if (!order) throw new NotFoundException('Order not found');

        if (
            requester.role !== 'ADMIN' &&
            order.userId.toString() !== requester.userId
        ) {
            throw new ForbiddenException();
        }

        return order;
    }

    async findAll() {
        return this.orderModel.find();
    }
}
