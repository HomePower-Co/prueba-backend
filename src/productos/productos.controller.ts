import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Param,
  Body,
  UsePipes,
  ValidationPipe,
} from '@nestjs/common';
import { ProductosService } from './productos.service';
import { Producto } from './producto.entity';
import { CreateProductoDto } from './dto/create-producto.dto';
import { UpdateProductoDto } from './dto/update-producto.dto';
import { ProductoNotFoundException } from './productos.exception';

@Controller('productos')
export class ProductosController {
  constructor(private readonly productosService: ProductosService) {}

  @Get()
  async findAll(): Promise<Producto[]> {
    return this.productosService.findAll();
  }

  @Get(':id')
  async findOne(@Param('id') id: string): Promise<Producto> {
    const producto = await this.productosService.findOne(id);
    if (!producto) throw new ProductoNotFoundException(id);
    return producto;
  }

  @Post()
  @UsePipes(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true }))
  async create(@Body() data: CreateProductoDto): Promise<Producto> {
    return this.productosService.create(data);
  }

  @Put(':id')
  @UsePipes(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true }))
  async update(
    @Param('id') id: string,
    @Body() data: UpdateProductoDto,
  ): Promise<Producto> {
    const producto = await this.productosService.update(id, data);
    if (!producto) throw new ProductoNotFoundException(id);
    return producto;
  }

  @Delete(':id')
  async remove(@Param('id') id: string): Promise<Producto> {
    return this.productosService.remove(id);
  }
}
