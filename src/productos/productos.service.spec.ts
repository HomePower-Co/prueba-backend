import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Producto } from './producto.entity';
import { Repository } from 'typeorm';
import { ProductoNotFoundException } from './productos.exception';
import { ProductosService } from './productos.service';

const mockProducto = {
  id: 'uuid-test',
  nombre: 'Test Producto',
  precio: 10.5,
  stock: 5,
};

const mockRepository = {
  find: () => Promise.resolve([mockProducto]),
  findOneBy: () => Promise.resolve(mockProducto),
  create: () => mockProducto,
  save: () => Promise.resolve(mockProducto),
  update: () => Promise.resolve(undefined),
  delete: () => Promise.resolve(undefined),
};

beforeAll(() => {
  jest.spyOn(mockRepository, 'find').mockResolvedValue([mockProducto]);
  jest.spyOn(mockRepository, 'findOneBy').mockResolvedValue(mockProducto);
  jest.spyOn(mockRepository, 'create').mockReturnValue(mockProducto);
  jest.spyOn(mockRepository, 'save').mockResolvedValue(mockProducto);
  jest.spyOn(mockRepository, 'update').mockResolvedValue(undefined);
  jest.spyOn(mockRepository, 'delete').mockResolvedValue(undefined);
});

describe('ProductosService', () => {
  let service: ProductosService;
  let repository: Repository<Producto>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ProductosService,
        {
          provide: getRepositoryToken(Producto),
          useValue: mockRepository,
        },
      ],
    }).compile();

    service = module.get<ProductosService>(ProductosService);
    repository = module.get<Repository<Producto>>(getRepositoryToken(Producto));
  });

  it('debe retornar todos los productos', async () => {
    const productos = await service.findAll();
    expect(productos).toEqual([mockProducto]);
    expect(repository.find).toHaveBeenCalled();
  });

  it('debe retornar un producto por id', async () => {
    const producto = await service.findOne('uuid-test');
    expect(producto).toEqual(mockProducto);
    expect(repository.findOneBy).toHaveBeenCalledWith({
      id: 'uuid-test',
    });
  });

  it('debe crear un producto', async () => {
    const producto = await service.create(mockProducto);
    expect(producto).toEqual(mockProducto);
    expect(repository.create).toHaveBeenCalledWith(mockProducto);
    expect(repository.save).toHaveBeenCalledWith(mockProducto);
  });

  it('debe actualizar un producto', async () => {
    const producto = await service.update('uuid-test', { nombre: 'Nuevo' });
    expect(producto).toEqual(mockProducto);
    expect(repository.update).toHaveBeenCalledWith('uuid-test', {
      nombre: 'Nuevo',
    });
  });

  it('debe lanzar excepción si elimina producto inexistente', async () => {
    (repository.findOneBy as jest.Mock).mockResolvedValueOnce(null);
    await expect(service.remove('no-id')).rejects.toThrow(
      ProductoNotFoundException,
    );
  });
});
