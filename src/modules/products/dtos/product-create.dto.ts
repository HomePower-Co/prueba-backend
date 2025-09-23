import {
  IsString,
  IsNotEmpty,
  IsNumber,
  IsPositive,
  MaxLength,
} from 'class-validator';

export class ProductCreateDto {
  @MaxLength(100, { message: 'El nombre no puede tener más de 100 caracteres' })
  @IsString({ message: 'El nombre debe ser una cadena de texto' })
  @IsNotEmpty({ message: 'El nombre es obligatorio' })
  name: string;

  @IsNumber(
    { maxDecimalPlaces: 0 },
    { message: 'El stock debe ser un número entero' },
  )
  @IsPositive({ message: 'El precio debe ser un número positivo' })
  @IsNotEmpty({ message: 'El precio es obligatorio' })
  price: number;

  @IsNumber(
    { maxDecimalPlaces: 0 },
    { message: 'El stock debe ser un número entero' },
  )
  @IsPositive({ message: 'El stock debe ser un número positivo' })
  @IsNotEmpty({ message: 'El stock es obligatorio' })
  stock: number;
}
