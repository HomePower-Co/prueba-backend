import { IsDecimal, IsNumber, IsPositive, IsString, MinLength } from "class-validator";

export class CreateProductoDto {
 
 @IsString({message:'El nombre del producto debe ser una cadena de texto'})
 @MinLength(3,{message:'El nombre del producto no cumple con la longitud mínima de 3 caracteres'})
 nombre:string;

 @IsNumber({},{message:'El precio del producto debe ser un número'})
 @IsPositive({message:'El precio del producto debe ser un número positivo'})
 precio:number;

 @IsNumber({},{message:'El stock del producto debe ser un número'})
 @IsPositive({message:'El stock del producto debe ser un número positivo'})
 stock:number;

}
