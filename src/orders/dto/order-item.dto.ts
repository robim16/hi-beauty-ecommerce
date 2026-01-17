import { ApiProperty } from '@nestjs/swagger';
import { IsMongoId, IsInt, Min } from 'class-validator';

export class OrderItemDto {
  @ApiProperty({
    description: 'Product ID',
    example: '65a7cbe12f1c2a0012a4b123',
  })
  @IsMongoId()
  productId: string;

  @ApiProperty({
    description: 'Quantity of the product',
    example: 2,
    minimum: 1,
  })
  @IsInt()
  @Min(1)
  quantity: number;
}
