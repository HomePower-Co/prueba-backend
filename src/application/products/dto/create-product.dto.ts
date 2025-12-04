import { IsString, IsNumber, IsUUID, IsOptional, IsDecimal, Min, IsNotEmpty } from 'class-validator';

export class CreateProductDto {
  @IsOptional()
  @IsUUID()
  id?: string;

  @IsString()
  @IsNotEmpty()
  nombre!: string;

  @IsString()
  @IsNotEmpty()
  precio!: string;

  @IsNumber()
  @Min(0)
  stock!: number;
}
