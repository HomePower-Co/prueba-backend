import { Injectable } from '@nestjs/common';
import { ProductoNotFoundException } from './productos.exception';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Producto } from './producto.entity';
import { CreateProductoDto } from './dto/create-producto.dto';
import { UpdateProductoDto } from './dto/update-producto.dto';

@Injectable()
export class ProductosService {
  constructor(
    @InjectRepository(Producto)
    private readonly productoRepository: Repository<Producto>,
  ) {}

  async findAll(): Promise<Producto[]> {
    return this.productoRepository.find();
  }

  async findOne(id: string): Promise<Producto | null> {
    return this.productoRepository.findOneBy({ id });
  }

  async create(data: CreateProductoDto): Promise<Producto> {
    const producto = this.productoRepository.create(data);
    return this.productoRepository.save(producto);
  }

  async update(id: string, data: UpdateProductoDto): Promise<Producto> {
    const producto = await this.findOne(id);
    if (!producto) throw new ProductoNotFoundException(id);
    await this.productoRepository.update(id, data);
    const actualizado = await this.findOne(id);
    if (!actualizado) throw new ProductoNotFoundException(id);
    return actualizado;
  }

  async remove(id: string): Promise<Producto> {
    const producto = await this.findOne(id);
    if (!producto) throw new ProductoNotFoundException(id);
    await this.productoRepository.delete(id);
    return producto;
  }
}
