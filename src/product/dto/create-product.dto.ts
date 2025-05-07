import { IsString, IsNumber, Min, Length } from 'class-validator';

export class CreateProductDto {
  @IsString()
  @Length(3, 100, { message: 'El nombre debe tener entre 3 y 100 caracteres' })
  nombre: string;

  @IsNumber({ maxDecimalPlaces: 2 })
  @Min(0.01)
  precio: number;

  @IsNumber({}, { message: 'El stock debe ser un número entero' })
  @Min(0, { message: 'El stock no puede ser negativo' })
  stock: number;
}