import { Controller, Get, Post, Body, Patch, Param, Delete, ParseUUIDPipe, BadRequestException } from '@nestjs/common';
import { ProductoService } from './productos.service';
import { CreateProductoDto } from './dto/create-producto.dto';
import { UpdateProductoDto } from './dto/update-producto.dto';

@Controller('productos')
export class ProductosController {
  constructor(private readonly productosService: ProductoService) { }

  @Post('agregar')
  create(@Body() createProductoDto: CreateProductoDto) {
    return this.productosService.create(createProductoDto);
  }

  @Get('listar')
  findAll() {
    return this.productosService.findAll();
  }

  @Get('consultar/:id')
  findOne(@Param('id', new ParseUUIDPipe({
    exceptionFactory: () => new BadRequestException('El formato del id es incorrecto. Debe ser un UUID válido.')
  })) id: string) {
    return this.productosService.findOne(id);
  }

  @Patch('actualizar/:id')
  update(@Param('id', new ParseUUIDPipe({
    exceptionFactory: () => new BadRequestException('El formato del id es incorrecto. Debe ser un UUID válido.')
  })) id: string, @Body() updateProductoDto: UpdateProductoDto) {
    return this.productosService.update(id, updateProductoDto);
  }

  @Delete('eliminar/:id')
  remove(@Param('id', new ParseUUIDPipe({
    exceptionFactory: () => new BadRequestException('El formato del id es incorrecto. Debe ser un UUID válido.')
  })) id: string) {
    return this.productosService.remove(id);
  }
}
