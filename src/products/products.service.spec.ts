import { Test, TestingModule } from '@nestjs/testing';
import { ProductsService } from './products.service';
import { NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

jest.mock('../prisma/prisma.service', () => ({
  PrismaService: class PrismaService {},
}));

describe('ProductsService', () => {
  let service: ProductsService;
  let prismaService: {
    product: {
      create: jest.Mock;
      findMany: jest.Mock;
      count: jest.Mock;
      findUnique: jest.Mock;
      update: jest.Mock;
      delete: jest.Mock;
    };
    $transaction: jest.Mock;
  };

  beforeEach(async () => {
    prismaService = {
      product: {
        create: jest.fn(),
        findMany: jest.fn(),
        count: jest.fn(),
        findUnique: jest.fn(),
        update: jest.fn(),
        delete: jest.fn(),
      },
      $transaction: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ProductsService,
        {
          provide: PrismaService,
          useValue: prismaService,
        },
      ],
    }).compile();

    service = module.get<ProductsService>(ProductsService);
  });

  it('create() creates and returns a product', async () => {
    const created = {
      id: 'uuid-1',
      name: 'Product 1',
      price: 100.5,
      stock: 5,
    };
    prismaService.product.create.mockResolvedValue(created);

    const result = await service.create({
      name: 'Product 1',
      price: 100.5,
      stock: 5,
    });

    expect(result).toEqual(created);
    expect(prismaService.product.create).toHaveBeenCalledWith({
      data: { name: 'Product 1', price: 100.5, stock: 5 },
    });
  });

  it('findAll() returns a list and total', async () => {
    const products = [{ id: 'uuid-1' }, { id: 'uuid-2' }];
    prismaService.$transaction.mockResolvedValue([products, 2]);
    prismaService.product.findMany.mockReturnValue('findManyQuery');
    prismaService.product.count.mockReturnValue('countQuery');

    const result = await service.findAll(0, 10);

    expect(result).toEqual({ data: products, total: 2 });
    expect(prismaService.product.findMany).toHaveBeenCalledWith({
      skip: 0,
      take: 10,
      orderBy: { createdAt: 'desc' },
    });
    expect(prismaService.product.count).toHaveBeenCalled();
    expect(prismaService.$transaction).toHaveBeenCalledWith([
      'findManyQuery',
      'countQuery',
    ]);
  });

  it('findOne() returns an existing product', async () => {
    const product = { id: 'uuid-1', name: 'Product 2', price: 35.2, stock: 8 };
    prismaService.product.findUnique.mockResolvedValue(product);

    const result = await service.findOne('uuid-1');

    expect(result).toEqual(product);
    expect(prismaService.product.findUnique).toHaveBeenCalledWith({
      where: { id: 'uuid-1' },
    });
  });

  it('findOne() throws NotFoundException if not found', async () => {
    prismaService.product.findUnique.mockResolvedValue(null);

    await expect(service.findOne('uuid-x')).rejects.toBeInstanceOf(
      NotFoundException,
    );
  });

  it('update() updates and returns a product', async () => {
    const existing = { id: 'uuid-1', name: 'Product 2', price: 35.2, stock: 8 };
    const updated = {
      id: 'uuid-1',
      name: 'Product 2 Pro',
      price: 50.5,
      stock: 10,
    };
    prismaService.product.findUnique.mockResolvedValue(existing);
    prismaService.product.update.mockResolvedValue(updated);

    const result = await service.update('uuid-1', {
      name: 'Product 2 Pro',
      price: 50.5,
      stock: 10,
    });

    expect(result).toEqual(updated);
    expect(prismaService.product.update).toHaveBeenCalledWith({
      where: { id: 'uuid-1' },
      data: { name: 'Product 2 Pro', price: 50.5, stock: 10 },
    });
  });

  it('remove() removes and returns a product', async () => {
    const existing = { id: 'uuid-1', nombre: 'Mouse', precio: 35.2, stock: 8 };
    prismaService.product.findUnique.mockResolvedValue(existing);
    prismaService.product.delete.mockResolvedValue(existing);

    const result = await service.remove('uuid-1');

    expect(result).toEqual(existing);
    expect(prismaService.product.delete).toHaveBeenCalledWith({
      where: { id: 'uuid-1' },
    });
  });

  it('remove() throws NotFoundException if not found', async () => {
    prismaService.product.findUnique.mockResolvedValue(null);

    await expect(service.remove('uuid-x')).rejects.toBeInstanceOf(
      NotFoundException,
    );
    expect(prismaService.product.delete).not.toHaveBeenCalled();
  });
});
