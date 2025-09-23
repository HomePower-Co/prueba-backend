import {
  Injectable,
  NotFoundException,
  UnprocessableEntityException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import {
  QueryFailedError,
  Repository,
  UpdateValuesMissingError,
} from 'typeorm';
import { Product } from './entities/product.entitty';
import { ProductCreateDto } from './dtos/product-create.dto';
import { ListFiltersDto } from './dtos/list-filters.dto';
import { DescendingEnum } from 'src/common/dtos/pagination.dto';
import { PaginatedResponseDto } from 'src/common/dtos/paginated-response.dto';
import { ProductUpdateDto } from './dtos/product-update.dto';

@Injectable()
export class ProductsService {
  constructor(
    @InjectRepository(Product)
    private readonly productRepository: Repository<Product>,
  ) {}

  /**
   * Crea un nuevo producto en la base de datos.
   * @param productDto DTO con los datos del producto a crear
   * @returns El producto creado
   * @throws UnprocessableEntityException si el nombre ya existe
   */
  async create(productDto: ProductCreateDto): Promise<Product> {
    try {
      const product = this.productRepository.create(productDto);

      await this.productRepository
        .createQueryBuilder()
        .insert()
        .into(Product)
        .values(product)
        .returning('*')
        .execute();

      return product;
    } catch (e) {
      if (e instanceof QueryFailedError) {
        // Verifica si es un error de clave única (unique constraint)
        if (e.message.includes('uq_product_name'))
          throw new UnprocessableEntityException('product_name_already_exists');
      }

      throw e;
    }
  }

  /**
   * Obtiene una lista paginada de productos, permitiendo filtros y ordenamiento.
   * @param filters DTO con filtros de búsqueda, paginación y ordenamiento
   * @returns Un objeto con la lista de productos y el total
   */
  async findAll(
    filters?: ListFiltersDto,
  ): Promise<PaginatedResponseDto<Product>> {
    const query = this.productRepository.createQueryBuilder('product');

    if (filters?.search) {
      query.andWhere('product.name ILIKE :search', {
        search: `%${filters.search}%`,
      });
    }
    if (filters?.sortBy) {
      const order = filters.descending === DescendingEnum.DESC ? 'DESC' : 'ASC';
      query.orderBy(`product.${filters.sortBy}`, order);
    }

    query.skip(filters?.skip ?? 0).take(filters?.limit ?? 30);

    const [data, total] = await query.getManyAndCount();
    return { data, total };
  }

  /**
   * Busca un producto por su ID.
   * @param id UUID del producto
   * @returns El producto encontrado o null si no existe
   */
  async findOne(id: string): Promise<Product | null> {
    return await this.productRepository
      .createQueryBuilder('product')
      .where('product.id = :id', { id })
      .getOne();
  }

  /**
   * Actualiza los datos de un producto existente.
   * Excluye propiedades indefinidas y lanza error si no hay nada para actualizar.
   * @param id UUID del producto a actualizar
   * @param updateDto DTO con los datos a modificar
   * @returns El producto actualizado
   * @throws NotFoundException si el producto no existe
   * @throws UnprocessableEntityException si no hay propiedades para actualizar o el nombre ya existe
   */
  async update(id: string, updateDto: ProductUpdateDto): Promise<Product> {
    try {
      const product = await this.findOne(id);
      if (!product) throw new NotFoundException('product_not_found');

      // Excluir propiedades indefinidas
      Object.assign(product, updateDto);

      Object.assign(product, updateDto);

      await this.productRepository
        .createQueryBuilder()
        .update(Product)
        .set(updateDto)
        .where('id = :id', { id })
        .returning('*')
        .execute();

      // Devuelve el producto actualizado desde la base de datos
      return product;
    } catch (e) {
      // Sí no se pasan propiedades para actualizar
      if (e instanceof UpdateValuesMissingError)
        throw new UnprocessableEntityException('no_properties_to_update');

      if (e instanceof QueryFailedError) {
        // Verifica si es un error de clave única (unique constraint)
        if (e.message.includes('uq_product_name'))
          throw new UnprocessableEntityException('product_name_already_exists');
      }

      throw e;
    }
  }

  /**
   * Elimina un producto por su ID.
   * @param id UUID del producto a eliminar
   * @throws NotFoundException si el producto no existe
   */
  async remove(id: string): Promise<void> {
    const result = await this.productRepository
      .createQueryBuilder()
      .delete()
      .from(Product)
      .where('id = :id', { id })
      .execute();

    if (result.affected === 0) throw new NotFoundException('product_not_found');
  }
}
