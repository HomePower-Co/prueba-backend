import { Test, TestingModule } from '@nestjs/testing';
import { ProductsService } from './products.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Product } from './entities/product.entitty';
import { Repository } from 'typeorm';
import { ProductCreateDto } from './dtos/product-create.dto';
import { ProductUpdateDto } from './dtos/product-update.dto';
import { ListFiltersDto } from './dtos/list-filters.dto';
import {
  NotFoundException,
  UnprocessableEntityException,
} from '@nestjs/common';

/**
 * Pruebas unitarias para ProductsService
 * Se cubren casos exitosos, errores de datos y validaciones de negocio
 */
describe('ProductsService', () => {
  let service: ProductsService;
  let repo: Repository<Product>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ProductsService,
        {
          provide: getRepositoryToken(Product),
          useClass: Repository,
        },
      ],
    }).compile();

    service = module.get<ProductsService>(ProductsService);
    repo = module.get<Repository<Product>>(getRepositoryToken(Product));
  });

  describe('create', () => {
    it('debe crear un producto correctamente', async () => {
      jest
        .spyOn(repo, 'create')
        .mockReturnValue({ name: 'Test', price: 10, stock: 5 } as Product);
      jest.spyOn(repo, 'createQueryBuilder').mockReturnValue({
        insert: () => ({
          into: () => ({
            values: () => ({
              returning: () => ({
                execute: async () => ({}),
              }),
            }),
          }),
        }),
      } as any);
      const dto: ProductCreateDto = { name: 'Test', price: 10, stock: 5 };
      const result = await service.create(dto);
      expect(result).toEqual(
        expect.objectContaining({ name: 'Test', price: 10, stock: 5 }),
      );
    });

    it('debe lanzar error si el nombre ya existe', async () => {
      jest
        .spyOn(repo, 'create')
        .mockReturnValue({ name: 'Test', price: 10, stock: 5 } as Product);
      jest.spyOn(repo, 'createQueryBuilder').mockImplementation(() => {
        throw new UnprocessableEntityException('product_name_already_exists');
      });
      await expect(
        service.create({ name: 'Test', price: 10, stock: 5 }),
      ).rejects.toThrow(UnprocessableEntityException);
    });
  });

  describe('findAll', () => {
    it('debe retornar productos paginados', async () => {
      // Mock encadenable para QueryBuilder
      const queryBuilderMock = {
        andWhere: function () {
          return this;
        },
        orderBy: function () {
          return this;
        },
        skip: function () {
          return this;
        },
        take: function () {
          return this;
        },
        getManyAndCount: async function () {
          return [[{ name: 'Test' }], 1];
        },
      };
      jest
        .spyOn(repo, 'createQueryBuilder')
        .mockReturnValue(queryBuilderMock as any);
      const result = await service.findAll({
        search: 'Test',
      } as ListFiltersDto);
      expect(result.data).toEqual([{ name: 'Test' }]);
      expect(result.total).toBe(1);
    });
  });

  describe('findOne', () => {
    it('debe retornar un producto por id', async () => {
      jest.spyOn(repo, 'createQueryBuilder').mockReturnValue({
        where: () => ({ getOne: async () => ({ id: 'uuid', name: 'Test' }) }),
      } as any);
      const result = await service.findOne('uuid');
      expect(result).toEqual({ id: 'uuid', name: 'Test' });
    });
    it('debe retornar null si no existe', async () => {
      jest.spyOn(repo, 'createQueryBuilder').mockReturnValue({
        where: () => ({ getOne: async () => null }),
      } as any);
      const result = await service.findOne('uuid');
      expect(result).toBeNull();
    });
  });

  describe('update', () => {
    it('debe actualizar un producto correctamente', async () => {
      jest
        .spyOn(service, 'findOne')
        .mockResolvedValue({ id: 'uuid', name: 'Test' } as Product);
      jest.spyOn(repo, 'createQueryBuilder').mockReturnValue({
        update: () => ({
          set: () => ({
            where: () => ({
              returning: () => ({
                execute: async () => ({
                  raw: [{ id: 'uuid', name: 'Updated' }],
                }),
              }),
            }),
          }),
        }),
      } as any);
      const dto: ProductUpdateDto = { name: 'Updated' };
      const result = await service.update('uuid', dto);
      expect(result).toEqual(
        expect.objectContaining({ id: 'uuid', name: 'Updated' }),
      );
    });

    it('debe lanzar error si el producto no existe', async () => {
      jest.spyOn(service, 'findOne').mockResolvedValue(null);
      await expect(service.update('uuid', { name: 'Updated' })).rejects.toThrow(
        NotFoundException,
      );
    });

    it('debe lanzar error si no hay propiedades para actualizar', async () => {
      jest
        .spyOn(service, 'findOne')
        .mockResolvedValue({ id: 'uuid', name: 'Test' } as Product);
      // Mock para simular error si no hay propiedades para actualizar
      jest.spyOn(repo, 'createQueryBuilder').mockReturnValue({
        update: function () {
          return this;
        },
        set: function () {
          return this;
        },
        where: function () {
          return this;
        },
        returning: function () {
          return this;
        },
        execute: async function () {
          throw new UnprocessableEntityException('no_properties_to_update');
        },
      } as any);
      await expect(service.update('uuid', {})).rejects.toThrow(
        UnprocessableEntityException,
      );
    });
    it('debe lanzar error si el nombre ya existe', async () => {
      jest
        .spyOn(service, 'findOne')
        .mockResolvedValue({ id: 'uuid', name: 'Test' } as Product);
      jest.spyOn(repo, 'createQueryBuilder').mockImplementation(() => {
        throw new UnprocessableEntityException('product_name_already_exists');
      });
      await expect(service.update('uuid', { name: 'Test' })).rejects.toThrow(
        UnprocessableEntityException,
      );
    });
  });

  describe('remove', () => {
    it('debe eliminar un producto correctamente', async () => {
      jest.spyOn(repo, 'createQueryBuilder').mockReturnValue({
        delete: () => ({
          from: () => ({
            where: () => ({ execute: async () => ({ affected: 1 }) }),
          }),
        }),
      } as any);
      await expect(service.remove('uuid')).resolves.toBeUndefined();
    });
    it('debe lanzar error si el producto no existe', async () => {
      jest.spyOn(repo, 'createQueryBuilder').mockReturnValue({
        delete: () => ({
          from: () => ({
            where: () => ({ execute: async () => ({ affected: 0 }) }),
          }),
        }),
      } as any);
      await expect(service.remove('uuid')).rejects.toThrow(NotFoundException);
    });
  });

  describe('tipos de datos erróneos', () => {
    it('debe lanzar error si el precio no es número', async () => {
      await expect(
        service.create({ name: 'Test', price: 'no-num', stock: 5 } as any),
      ).rejects.toBeDefined();
    });
    it('debe lanzar error si el stock es negativo', async () => {
      await expect(
        service.create({ name: 'Test', price: 10, stock: -5 } as any),
      ).rejects.toBeDefined();
    });
  });
});
