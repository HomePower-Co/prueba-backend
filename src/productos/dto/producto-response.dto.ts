import { ApiProperty } from '@nestjs/swagger';

export class ProductoResponseDto {
  @ApiProperty({
    description: 'ID único del producto (UUID)',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  id: string;

  @ApiProperty({
    description: 'Nombre del producto',
    example: 'Laptop HP Pavilion 15',
  })
  nombre: string;

  @ApiProperty({
    description: 'Precio del producto',
    example: 999.99,
  })
  precio: number;

  @ApiProperty({
    description: 'Cantidad disponible en inventario',
    example: 15,
  })
  stock: number;

  @ApiProperty({
    description: 'Fecha de creación',
    example: '2024-01-01T00:00:00.000Z',
  })
  createdAt: Date;

  @ApiProperty({
    description: 'Fecha de última actualización',
    example: '2024-01-01T00:00:00.000Z',
  })
  updatedAt: Date;
}

export class PaginatedProductosResponseDto {
  @ApiProperty({
    description: 'Array de productos',
    type: [ProductoResponseDto],
  })
  data: ProductoResponseDto[];

  @ApiProperty({
    description: 'Metadata de paginación',
    example: {
      total: 100,
      page: 1,
      limit: 10,
      totalPages: 10,
      hasNextPage: true,
      hasPreviousPage: false,
    },
  })
  meta: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
    hasNextPage: boolean;
    hasPreviousPage: boolean;
  };
}

export class DeleteProductoResponseDto {
  @ApiProperty({
    description: 'Mensaje de confirmación',
    example:
      'Producto con ID 123e4567-e89b-12d3-a456-426614174000 eliminado exitosamente',
  })
  message: string;
}
