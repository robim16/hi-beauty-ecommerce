import { ApiProperty } from '@nestjs/swagger';
import { IsBoolean, IsNumber, IsOptional, IsString } from 'class-validator';

export class CreateProductDto {

  @ApiProperty({
    description: 'Product name',
    example: 'product 1',
  })
  @IsString()
  name: string;

  @ApiProperty({
    description: 'Product description',
    example: 'product 1 description',
  })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiProperty({
    description: 'Product price',
    example: 100,
  })
  @IsNumber()
  price: number;

  @ApiProperty({
    description: 'Product currency',
    example: 'USD',
  })
  @IsOptional()
  @IsString()
  currency?: string;

  @ApiProperty({
    description: 'Product stock',
    example: 100,
    minimum: 0,
  })
  @IsNumber()
  stock: number;


  @ApiProperty({
    description: 'Product category',
    example: 'skincare',
  })
  @IsOptional()
  @IsString()
  category?: string;

  @ApiProperty({
    description: 'Product is active',
    example: true,
  })
  @IsOptional()
  @IsBoolean()
  isActive?: boolean;
}
