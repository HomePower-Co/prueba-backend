import {
  IsString,
  IsNumber,
  IsInt,
  Min,
  IsUUID,
  IsOptional,
} from 'class-validator';

export class CreateProductoDto {
  @IsOptional()
  @IsUUID()
  id?: string;

  @IsString()
  nombre: string;

  @IsNumber({ maxDecimalPlaces: 2 })
  @Min(0)
  precio: number;

  @IsInt()
  @Min(0)
  stock: number;
}
