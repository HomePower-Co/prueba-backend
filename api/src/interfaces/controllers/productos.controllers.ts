import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Param,
  Body,
  UseFilters,
  NotFoundException,
  BadRequestException,
  ConflictException,
} from '@nestjs/common';

/* CASOS DE USO  */
import { DeleteProductos } from '@application/casos-uso/productos/DeleteProducto';
import { GetProducto } from '@application/casos-uso/productos/GetProducto';
import { GetProductos } from '@application/casos-uso/productos/GetProductos';
import { PostCrearProducto } from '@application/casos-uso/productos/PostCrearProducto';
import { PutCrearProducto } from '@application/casos-uso/productos/PutProducto';

/* DTO */

import { CrearProductoDto } from '@interfaces/dto/crearProducto.dto';
import { ActualizarProductoDto } from '@interfaces/dto/actualizarProducto.dto';

/* FILTROS ESTADOS HTTP  */
import { TodasExpecionesFiltro } from '@interfaces/filters/httpFiltroExpeciones';
import { Productos } from '@domain/entities/productos.entities';

@Controller('productos')
@UseFilters(TodasExpecionesFiltro)
export class ProductosController {
  constructor(
    private readonly _DeleteProductos: DeleteProductos,
    private readonly _GetProducto: GetProducto,
    private readonly _GetProductos: GetProductos,
    private readonly _PostCrearProducto: PostCrearProducto,
    private readonly _PutCrearProducto: PutCrearProducto,
  ) {}

  @Post()
  @UseFilters(TodasExpecionesFiltro)
  async postProducto(@Body() dto: CrearProductoDto) {
    const producto = new Productos(
      dto.nombre,
      dto.precio,
      dto.stock,
      1,
      undefined,
    );

    const productoCreado = await this._PostCrearProducto.execute(producto);

    if (!productoCreado) {
      throw new ConflictException('El producto ya esta creado.');
    }

    return productoCreado;
  }

  @Get()
  @UseFilters(TodasExpecionesFiltro)
  async getProductos() {
    const productos = await this._GetProductos.execute();

    if (!productos || productos.length === 0) {
      throw new NotFoundException('No se encontraron productos');
    }

    return productos;
  }

  @Get(':id')
 async getProducto(@Param('id') id: string) {

    const producto = await this._GetProducto.execute(id);

    if (!producto) {
      throw new NotFoundException('No se encontró ningun producto')
    }

    return producto
  }

  @Put(':id')
 async putProducto(@Param('id') id: string, @Body() dto: ActualizarProductoDto) {
    const producto = new Productos(
      dto.nombre ?? '',
      dto.precio ?? 0,
      dto.stock ?? 0,
      1,
    );
    
    const productoActualizado = await this._PutCrearProducto.execute(producto, id);

    if(!productoActualizado){
      throw new BadRequestException("No se actualizo el producto")
    }

    return productoActualizado
  }

  @Delete(':id')
  DeleteProductos(@Param('id') id: string) {
    return this._DeleteProductos.execute(id);
  }
}
