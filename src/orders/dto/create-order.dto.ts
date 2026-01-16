import { IsArray, IsMongoId, IsNumber, Min } from 'class-validator';

export class CreateOrderItemDto {
  @IsMongoId()
  productId: string;

  @IsNumber()
  @Min(1)
  quantity: number;
}

export class CreateOrderDto {
  @IsArray()
  items: CreateOrderItemDto[];
}
