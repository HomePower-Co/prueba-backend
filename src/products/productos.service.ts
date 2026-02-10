import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Producto } from './entities/producto.entity';
import { CreateProductoDto } from './dto/create-producto.dto';
import { UpdateProductoDto } from './dto/update-producto.dto';

@Injectable()
export class ProductosService {
  constructor(
    @InjectRepository(Producto)
    private productosRepository: Repository<Producto>,
  ) {}

  async create(createProductoDto: CreateProductoDto): Promise<Producto> {
    try {
      const producto = this.productosRepository.create(createProductoDto);
      return await this.productosRepository.save(producto);
    } catch (error) {
      throw new BadRequestException('Error al crear el producto');
    }
  }

  async findAll(): Promise<Producto[]> {
    return await this.productosRepository.find({
      order: { createdAt: 'DESC' },
    });
  }

  async findOne(id: string): Promise<Producto> {
    const producto = await this.productosRepository.findOne({
      where: { id },
    });
    if (!producto) {
      throw new NotFoundException(`Producto con ID ${id} no encontrado`);
    }
    return producto;
  }

  async update(
    id: string,
    updateProductoDto: UpdateProductoDto,
  ): Promise<Producto> {
    const producto = await this.findOne(id);
    try {
      Object.assign(producto, updateProductoDto);
      return await this.productosRepository.save(producto);
    } catch (error) {
      throw new BadRequestException('Error al actualizar el producto');
    }
  }

  async remove(id: string): Promise<{ message: string }> {
    const producto = await this.findOne(id);
    await this.productosRepository.remove(producto);
    return { message: `Producto con ID ${id} eliminado exitosamente` };
  }
}
