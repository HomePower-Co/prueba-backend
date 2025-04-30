import { Transform } from 'class-transformer';
import {
  IsInt,
  IsNotEmpty,
  IsNumber,
  IsString,
  MaxLength,
  Min,
} from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateProductDto {
  @ApiProperty({
    description: 'Product name',
    example: 'Laptop HP',
    maxLength: 55,
  })
  @IsString()
  @IsNotEmpty({ message: 'El nombre es requerido' })
  @MaxLength(55, { message: 'El nombre no puede tener más de 55 caracteres' })
  @Transform(({ value }) => (value ? value.toLowerCase().trim() : null))
  name: string;

  @ApiProperty({
    description: 'Product price',
    example: 999.99,
    minimum: 0,
    type: 'number',
    format: 'float',
  })
  @IsNumber(
    { maxDecimalPlaces: 2 },
    { message: 'El precio debe ser un número con máximo 2 decimales' },
  )
  @Min(0, { message: 'El precio no puede ser negativo' })
  price: number;

  @ApiProperty({
    description: 'Product stock',
    example: 10,
    minimum: 0,
    type: 'integer',
  })
  @IsInt({ message: 'El stock debe ser un número entero' })
  @Min(0, { message: 'El stock no puede ser negativo' })
  stock: number;
}
