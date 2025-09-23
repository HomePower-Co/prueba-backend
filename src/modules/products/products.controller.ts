import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  HttpCode,
  ParseUUIDPipe,
  NotFoundException,
  Query,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiParam,
  ApiBody,
} from '@nestjs/swagger';
import { ProductsService } from './products.service';
import { Product } from './entities/product.entitty';
import { ProductCreateDto } from './dtos/product-create.dto';
import { ListFiltersDto } from './dtos/list-filters.dto';
import { PaginatedResponseDto } from 'src/common/dtos/paginated-response.dto';
import { ProductUpdateDto } from './dtos/product-update.dto';

@ApiTags('Products')
@Controller('products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  @Post()
  @ApiOperation({
    summary: 'Crear un producto',
    description: 'Crea un nuevo producto en la base de datos.',
  })
  @ApiBody({ type: ProductCreateDto })
  @ApiResponse({
    status: 201,
    description: 'Producto creado exitosamente.',
    type: Product,
  })
  async create(@Body() productDto: ProductCreateDto): Promise<Product> {
    return await this.productsService.create(productDto);
  }

  @Get()
  @ApiOperation({
    summary: 'Listar productos',
    description:
      'Obtiene todos los productos registrados con filtros y paginación.',
  })
  @ApiResponse({
    status: 200,
    description: 'Respuesta paginada de productos.',
    type: PaginatedResponseDto,
  })
  async findAll(
    @Query() filters: ListFiltersDto,
  ): Promise<PaginatedResponseDto<Product>> {
    return await this.productsService.findAll(filters);
  }

  @Get(':id')
  @ApiOperation({
    summary: 'Obtener producto',
    description: 'Obtiene un producto por su ID.',
  })
  @ApiParam({
    name: 'id',
    type: 'string',
    description: 'ID del producto',
    example: 'uuid',
  })
  @ApiResponse({
    status: 200,
    description: 'Producto encontrado.',
    type: Product,
  })
  @ApiResponse({ status: 404, description: 'Producto no encontrado.' })
  async findOne(
    @Param('id', new ParseUUIDPipe()) id: string,
  ): Promise<Product> {
    const product = await this.productsService.findOne(id);

    if (!product) throw new NotFoundException('product_not_found');

    return product;
  }

  @Put(':id')
  @ApiOperation({
    summary: 'Actualizar producto',
    description: 'Actualiza los datos de un producto existente.',
  })
  @ApiParam({
    name: 'id',
    type: 'string',
    description: 'ID del producto',
    example: 'uuid',
  })
  @ApiBody({ type: ProductUpdateDto })
  @ApiResponse({
    status: 200,
    description: 'Producto actualizado.',
    type: Product,
  })
  @ApiResponse({ status: 404, description: 'Producto no encontrado.' })
  async update(
    @Param('id', new ParseUUIDPipe()) id: string,
    @Body() updateDto: ProductUpdateDto,
  ): Promise<Product> {
    return await this.productsService.update(id, updateDto);
  }

  @Delete(':id')
  @ApiOperation({
    summary: 'Eliminar producto',
    description: 'Elimina un producto por su ID.',
  })
  @ApiParam({
    name: 'id',
    type: 'string',
    description: 'ID del producto',
    example: 'uuid',
  })
  @ApiResponse({ status: 204, description: 'Producto eliminado.' })
  @ApiResponse({ status: 404, description: 'Producto no encontrado.' })
  @HttpCode(204)
  async remove(@Param('id', new ParseUUIDPipe()) id: string): Promise<void> {
    await this.productsService.remove(id);
  }
}
