import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { CreateProductoDto } from './dto/create-producto.dto';
import { UpdateProductoDto } from './dto/update-producto.dto';
import { ProductosRepository } from './productos.repository';

@Injectable()
export class ProductosService {
  constructor(private readonly repository: ProductosRepository) {}

  async create(dto: CreateProductoDto) {
    return this.repository.create(dto);
  }

  async findAll() {
    return this.repository.findAll();
  }

  async findOne(id: string) {
    const producto = await this.repository.findOne(id);
    if (!producto) {
      throw new NotFoundException('Producto no encontrado');
    }
    return producto;
  }

  async update(id: string, dto: UpdateProductoDto) {
    const existente = await this.repository.findOne(id);
    if (!existente) {
      throw new NotFoundException(`Producto con ID ${id} no encontrado`);
    }
    
    if (Object.keys(dto).length === 0) {
      throw new BadRequestException('Al menos un campo debe ser actualizado');
    }

    return this.repository.update(id, dto);
  }

  async remove(id: string) {
    const existente = await this.repository.findOne(id);
    if (!existente) {
      throw new NotFoundException(`Producto con ID ${id} no encontrado`);
    }

    return this.repository.remove(id);
  }
}
