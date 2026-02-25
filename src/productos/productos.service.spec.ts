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
  find: jest.fn().mockResolvedValue([mockProducto]),
  findOneBy: jest.fn().mockResolvedValue(mockProducto),
  create: jest.fn().mockReturnValue(mockProducto),
  save: jest.fn().mockResolvedValue(mockProducto),
  update: jest.fn().mockResolvedValue(undefined),
  delete: jest.fn().mockResolvedValue(undefined),
};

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
    expect(repository.find.bind(repository)).toHaveBeenCalled();
  });

  it('debe retornar un producto por id', async () => {
    const producto = await service.findOne('uuid-test');
    expect(producto).toEqual(mockProducto);
    expect(repository.findOneBy.bind(repository)).toHaveBeenCalledWith({
      id: 'uuid-test',
    });
  });

  it('debe crear un producto', async () => {
    const producto = await service.create(mockProducto);
    expect(producto).toEqual(mockProducto);
    expect(repository.create.bind(repository)).toHaveBeenCalledWith(
      mockProducto,
    );
    expect(repository.save.bind(repository)).toHaveBeenCalledWith(mockProducto);
  });

  it('debe actualizar un producto', async () => {
    const producto = await service.update('uuid-test', { nombre: 'Nuevo' });
    expect(producto).toEqual(mockProducto);
    expect(repository.update.bind(repository)).toHaveBeenCalledWith(
      'uuid-test',
      {
        nombre: 'Nuevo',
      },
    );
  });

  it('debe lanzar excepción si elimina producto inexistente', async () => {
    (repository.findOneBy as jest.Mock).mockResolvedValueOnce(null);
    await expect(service.remove('no-id')).rejects.toThrow(
      ProductoNotFoundException,
    );
  });
});
