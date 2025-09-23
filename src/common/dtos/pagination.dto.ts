import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { Max, Min, IsInt, IsOptional, IsEnum, IsString } from 'class-validator';
import { IsValidColumn } from '../validators/column-name.validator';

export enum DescendingEnum {
  ASC = 'asc',
  DESC = 'desc',
}

/**
 * Clase base para respuestas paginadas reutilizable en cualquier listado.
 * Extiende esta clase en tus DTOs de respuesta para estandarizar la paginación.
 */
export class PaginationDto {
  static sortyByAllowedColumns: string[] = [];

  @ApiProperty({ description: 'Número de página', required: false, default: 1 })
  @Max(1000000, {
    message: 'Valor máximo de $constraint1',
  })
  @Min(1, { message: 'Valor mínimo de $constraint1' })
  @IsInt({ message: 'Debe ser un número entero' })
  @Type(() => Number)
  @IsOptional()
  page: number = 1;

  @ApiProperty({
    description: 'Número de filas por página',
    required: false,
    default: 30,
  })
  @Max(100, {
    message: 'Valor máximo de $constraint1',
  })
  @Min(0, { message: 'Valor mínimo de $constraint1' })
  @IsInt({ message: 'Debe ser un número entero' })
  @Type(() => Number)
  @IsOptional()
  limit: number = 30;

  @ApiProperty({
    description: 'Orden Ascendente/Descendente',
    required: false,
    enum: DescendingEnum,
  })
  @IsEnum(DescendingEnum, {
    message: 'Debe ser uno de los siguientes valores: $constraint1',
  })
  @IsOptional()
  descending?: DescendingEnum;

  @ApiProperty({
    description: 'Ordenar por (nombre del campo)',
    required: false,
  })
  @IsValidColumn()
  @IsString({ message: 'Debe ser una cadena de texto' })
  @IsOptional()
  sortBy?: string;

  @ApiProperty({ description: 'Filtro de busqueda', required: false })
  @IsString({ message: 'Debe ser una cadena de texto' })
  @IsOptional()
  search?: string;

  get skip() {
    return (this.page - 1) * this.limit;
  }
}
