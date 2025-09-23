import { ApiProperty } from '@nestjs/swagger';

/**
 * DTO genérico para respuestas paginadas de cualquier tipo de entidad o DTO.
 * Extiende este DTO para tipar la respuesta de listados paginados en tus endpoints.
 */
export class PaginatedResponseDto<T> {
  @ApiProperty({ description: 'Total de elementos disponibles', example: 100 })
  total: number;

  @ApiProperty({ isArray: true })
  data: T[];
}
