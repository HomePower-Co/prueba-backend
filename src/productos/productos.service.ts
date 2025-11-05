import { Injectable, HttpStatus } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateProductoDto } from './dto/create-producto.dto';
import { UpdateProductoDto } from './dto/update-producto.dto';
import { Producto } from '@prisma/client';
import { AppException } from '../common/exceptions/app.exception';
import { PaginationDto, PaginatedResult } from '../common/dto/pagination.dto';

@Injectable()
export class ProductosService {
  constructor(private readonly prisma: PrismaService) {}

  async create(createProductoDto: CreateProductoDto): Promise<Producto> {
    // Validación: No permitir productos con el mismo nombre (que no estén eliminados)
    const existente = await this.prisma.producto.findFirst({
      where: {
        nombre: createProductoDto.nombre,
        deletedAt: null,
      },
    });

    if (existente) {
      throw new AppException(
        `Ya existe un producto con el nombre "${createProductoDto.nombre}"`,
        HttpStatus.CONFLICT,
        'PRODUCTO_DUPLICADO',
      );
    }

    return await this.prisma.producto.create({
      data: createProductoDto,
    });
  }

  async findAll(
    paginationDto: PaginationDto,
  ): Promise<PaginatedResult<Producto>> {
    const { page = 1, limit = 10 } = paginationDto;
    const skip = (page - 1) * limit;

    const where = { deletedAt: null };

    const [data, total] = await Promise.all([
      this.prisma.producto.findMany({
        where,
        orderBy: { createdAt: 'desc' },
        skip,
        take: limit,
      }),
      this.prisma.producto.count({ where }),
    ]);

    const totalPages = Math.ceil(total / limit);

    return {
      data,
      meta: {
        total,
        page,
        limit,
        totalPages,
        hasNextPage: page < totalPages,
        hasPreviousPage: page > 1,
      },
    };
  }

  async findOne(id: string): Promise<Producto> {
    const producto = await this.prisma.producto.findFirst({
      where: {
        id,
        deletedAt: null,
      },
    });

    if (!producto) {
      throw new AppException(
        `Producto con ID ${id} no encontrado`,
        HttpStatus.NOT_FOUND,
        'PRODUCTO_NOT_FOUND',
      );
    }

    return producto;
  }

  async update(
    id: string,
    updateProductoDto: UpdateProductoDto,
  ): Promise<Producto> {
    // Verifica que el producto existe
    await this.findOne(id);

    // Si se está actualizando el nombre, verificar que no exista
    if (updateProductoDto.nombre) {
      const existente = await this.prisma.producto.findFirst({
        where: {
          nombre: updateProductoDto.nombre,
          deletedAt: null,
          id: { not: id }, // Excluir el producto actual
        },
      });

      if (existente) {
        throw new AppException(
          `Ya existe un producto con el nombre "${updateProductoDto.nombre}"`,
          HttpStatus.CONFLICT,
          'PRODUCTO_DUPLICADO',
        );
      }
    }

    return await this.prisma.producto.update({
      where: { id },
      data: updateProductoDto,
    });
  }

  async remove(id: string): Promise<{ message: string }> {
    // Verifica que el producto existe y no está eliminado
    const producto = await this.findOne(id);

    // Validación: No eliminar productos con stock disponible
    if (producto.stock > 0) {
      throw new AppException(
        `No se puede eliminar el producto "${producto.nombre}" porque tiene ${producto.stock} unidades en stock`,
        HttpStatus.BAD_REQUEST,
        'PRODUCTO_CON_STOCK',
      );
    }

    // Soft delete: marcar como eliminado
    await this.prisma.producto.update({
      where: { id },
      data: { deletedAt: new Date() },
    });

    return { message: `Producto con ID ${id} eliminado exitosamente` };
  }
}
