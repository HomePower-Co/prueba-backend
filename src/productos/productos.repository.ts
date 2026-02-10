import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateProductoDto } from './dto/create-producto.dto';
import { UpdateProductoDto } from './dto/update-producto.dto';
import { Producto } from '@prisma/client';

@Injectable()
export class ProductosRepository {
  constructor(private prisma: PrismaService) {}

  async create(data: CreateProductoDto): Promise<Producto> {
    return this.prisma.producto.create({
      data,
    });
  }

  async findAll(): Promise<Producto[]> {
    return this.prisma.producto.findMany({
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(id: string): Promise<Producto | null> {
    return this.prisma.producto.findUnique({
      where: { id },
    });
  }

  async update(id: string, data: UpdateProductoDto): Promise<Producto> {
    return this.prisma.producto.update({
      where: { id },
      data,
    });
  }

  async remove(id: string): Promise<Producto> {
    return this.prisma.producto.delete({
      where: { id },
    });
  }
}
