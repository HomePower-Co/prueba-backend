import { Test, TestingModule } from '@nestjs/testing';
import { ProductsController } from './products.controller';
import { ProductsService } from './products.service';
import { Product } from './entities/product.entitty';
import { ProductCreateDto } from './dtos/product-create.dto';
import { ProductUpdateDto } from './dtos/product-update.dto';
import { ListFiltersDto } from './dtos/list-filters.dto';
import { PaginatedResponseDto } from 'src/common/dtos/paginated-response.dto';
import {
  NotFoundException,
  UnprocessableEntityException,
} from '@nestjs/common';

/**
 * Pruebas unitarias para ProductsController
 * Se cubren casos exitosos, errores y validaciones de negocio
 */
describe('ProductsController', () => {
  let controller: ProductsController;
  let service: ProductsService;

  beforeEach(async () => {
    const serviceMock = {
      create: jest.fn(),
      findAll: jest.fn(),
      findOne: jest.fn(),
      update: jest.fn(),
      remove: jest.fn(),
    };
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ProductsController],
      providers: [{ provide: ProductsService, useValue: serviceMock }],
    }).compile();
    controller = module.get<ProductsController>(ProductsController);
    service = module.get<ProductsService>(ProductsService);
  });

  describe('create', () => {
    it('debe crear un producto correctamente', async () => {
      const dto: ProductCreateDto = { name: 'Test', price: 10, stock: 5 };
      const product = { id: 'uuid', ...dto } as Product;
      (service.create as jest.Mock).mockResolvedValue(product);
      expect(await controller.create(dto)).toEqual(product);
    });
    it('debe lanzar error si el nombre ya existe', async () => {
      (service.create as jest.Mock).mockRejectedValue(
        new UnprocessableEntityException('product_name_already_exists'),
      );
      await expect(
        controller.create({ name: 'Test', price: 10, stock: 5 }),
      ).rejects.toThrow(UnprocessableEntityException);
    });
  });

  describe('findAll', () => {
    it('debe retornar productos paginados', async () => {
      const paginated: PaginatedResponseDto<Product> = {
        data: [{ name: 'Test' } as Product],
        total: 1,
      };
      (service.findAll as jest.Mock).mockResolvedValue(paginated);
      expect(
        await controller.findAll({ search: 'Test' } as ListFiltersDto),
      ).toEqual(paginated);
    });
  });

  describe('findOne', () => {
    it('debe retornar un producto por id', async () => {
      const product = { id: 'uuid', name: 'Test' } as Product;
      (service.findOne as jest.Mock).mockResolvedValue(product);
      expect(await controller.findOne('uuid')).toEqual(product);
    });
    it('debe lanzar error si no existe', async () => {
      (service.findOne as jest.Mock).mockResolvedValue(null);
      await expect(controller.findOne('uuid')).rejects.toThrow(
        NotFoundException,
      );
    });
  });

  describe('update', () => {
    it('debe actualizar un producto correctamente', async () => {
      const product = { id: 'uuid', name: 'Updated' } as Product;
      (service.update as jest.Mock).mockResolvedValue(product);
      expect(await controller.update('uuid', { name: 'Updated' })).toEqual(
        product,
      );
    });
    it('debe lanzar error si no hay propiedades para actualizar', async () => {
      (service.update as jest.Mock).mockRejectedValue(
        new UnprocessableEntityException('no_properties_to_update'),
      );
      await expect(controller.update('uuid', {})).rejects.toThrow(
        UnprocessableEntityException,
      );
    });
    it('debe lanzar error si el producto no existe', async () => {
      (service.update as jest.Mock).mockRejectedValue(
        new NotFoundException('product_not_found'),
      );
      await expect(
        controller.update('uuid', { name: 'Updated' }),
      ).rejects.toThrow(NotFoundException);
    });
  });

  describe('remove', () => {
    it('debe eliminar un producto correctamente', async () => {
      (service.remove as jest.Mock).mockResolvedValue(undefined);
      await expect(controller.remove('uuid')).resolves.toBeUndefined();
    });
    it('debe lanzar error si el producto no existe', async () => {
      (service.remove as jest.Mock).mockRejectedValue(
        new NotFoundException('product_not_found'),
      );
      await expect(controller.remove('uuid')).rejects.toThrow(
        NotFoundException,
      );
    });
  });
});
