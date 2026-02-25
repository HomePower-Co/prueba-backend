import { IsString, IsNotEmpty, IsNumber, IsInt, Min, IsPositive } from 'class-validator';

export class CreateProductoDto {
    @IsString()
    @IsNotEmpty({ message: 'El nombre es obligatorio' })
    nombre: string;

    @IsNumber()
    @IsPositive({ message: 'El precio debe ser un número positivo' })
    precio: number;

    @IsInt()
    @IsNotEmpty({ message: 'El stock es obligatorio' })
    @Min(0, { message: 'El stock debe ser un número positivo' })
    stock: number;
}