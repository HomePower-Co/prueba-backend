import {
  IsString,
  IsNumber,
  IsPositive,
  MaxLength,
  IsOptional,
} from 'class-validator';

export class ProductUpdateDto {
  @MaxLength(100, { message: 'El nombre no puede tener más de 100 caracteres' })
  @IsString({ message: 'El nombre debe ser una cadena de texto' })
  @IsOptional()
  name?: string;

  @IsNumber(
    { maxDecimalPlaces: 0 },
    { message: 'El stock debe ser un número entero' },
  )
  @IsPositive({ message: 'El precio debe ser un número positivo' })
  @IsOptional()
  price?: number;

  @IsNumber(
    { maxDecimalPlaces: 0 },
    { message: 'El stock debe ser un número entero' },
  )
  @IsPositive({ message: 'El stock debe ser un número positivo' })
  @IsOptional()
  stock?: number;
}
