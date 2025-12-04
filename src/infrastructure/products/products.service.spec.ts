import { NotFoundException } from '@nestjs/common';
import { ProductsService } from './products.service';
import { ProductsRepository } from './products.repository';

describe('ProductsService', () => {
  let service: ProductsService;
  let repo: jest.Mocked<ProductsRepository>;

  beforeEach(() => {
    repo = {
      create: jest.fn(),
      save: jest.fn(),
      findAll: jest.fn(),
      findById: jest.fn(),
      delete: jest.fn(),
    } as any;

    service = new ProductsService(repo);
  });

  it('should create and save a product', async () => {
    const dto = { nombre: 'P1', precio: '10.00', stock: 2 };
    const entity = { id: 'uuid-1', ...dto } as any;
    repo.create.mockReturnValue(entity);
    repo.save.mockResolvedValue(entity);

    const res = await service.create(dto as any);
    expect(repo.create).toHaveBeenCalledWith({ ...dto });
    expect(repo.save).toHaveBeenCalledWith(entity);
    expect(res).toEqual(entity);
  });

  it('should return all products', async () => {
    const list = [{ id: '1' } as any];
    repo.findAll.mockResolvedValue(list);
    await expect(service.findAll()).resolves.toEqual(list);
  });

  it('should return one product by id', async () => {
    const item = { id: '1' } as any;
    repo.findById.mockResolvedValue(item);
    await expect(service.findOne('1')).resolves.toEqual(item);
  });

  it('should throw NotFound when product does not exist', async () => {
    repo.findById.mockResolvedValue(null as any);
    await expect(service.findOne('missing')).rejects.toBeInstanceOf(NotFoundException);
  });

  it('should update a product merging fields', async () => {
    const existing = { id: '1', nombre: 'Old', precio: '1.00', stock: 1 } as any;
    repo.findById.mockResolvedValue(existing);
    repo.save.mockImplementation(async (p: any) => p);

    const res = await service.update('1', { nombre: 'New' } as any);
    expect(res.nombre).toBe('New');
    expect(repo.save).toHaveBeenCalled();
  });

  it('should delete a product after verifying exists', async () => {
    repo.findById.mockResolvedValue({ id: '1' } as any);
    repo.delete.mockResolvedValue(undefined as any);
    const res = await service.remove('1');
    expect(repo.delete).toHaveBeenCalledWith('1');
    expect(res).toEqual({ deleted: true });
  });
});
