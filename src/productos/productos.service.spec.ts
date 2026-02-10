import { Test, TestingModule } from '@nestjs/testing';
import { ProductosService } from './productos.service';
import { ProductosRepository } from './productos.repository';

describe('ProductosService', () => {
  let service: ProductosService;
  let repository: ProductosRepository;

  const mockRepository = {
    create: jest.fn(),
    findAll: jest.fn(),
    findOne: jest.fn(),
    update: jest.fn(),
    remove: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ProductosService,
        {
          provide: ProductosRepository,
          useValue: mockRepository,
        },
      ],
    }).compile();

    service = module.get<ProductosService>(ProductosService);
    repository = module.get<ProductosRepository>(ProductosRepository);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('debe estar definido', () => {
    expect(service).toBeDefined();
  });

  describe('crear', () => {
    it('debe crear y devolver un producto', async () => {
      const dto = { nombre: 'Manzana', precio: 1.5, stock: 100 };
      const esperado = { id: 'uuid-123', ...dto, createdAt: new Date(), updatedAt: new Date() };
      mockRepository.create.mockResolvedValue(esperado);

      const resultado = await service.create(dto);

      expect(mockRepository.create).toHaveBeenCalledWith(dto);
      expect(resultado).toEqual(esperado);
    });
  });

  describe('findAll (listar todos)', () => {
    it('debe devolver un array de productos', async () => {
      const esperado = [{ id: 'uuid-1', nombre: 'Producto 1', precio: 10, stock: 50, createdAt: new Date(), updatedAt: new Date() }];
      mockRepository.findAll.mockResolvedValue(esperado);

      const resultado = await service.findAll();

      expect(mockRepository.findAll).toHaveBeenCalled();
      expect(resultado).toEqual(esperado);
    });
  });

  describe('findOne (obtener uno)', () => {
    it('debe devolver un producto por id', async () => {
      const id = 'uuid-123';
      const esperado = { id, nombre: 'Producto', precio: 5, stock: 20, createdAt: new Date(), updatedAt: new Date() };
      mockRepository.findOne.mockResolvedValue(esperado);

      const resultado = await service.findOne(id);

      expect(mockRepository.findOne).toHaveBeenCalledWith(id);
      expect(resultado).toEqual(esperado);
    });

    it('debe lanzar NotFoundException cuando el producto no existe', async () => {
      mockRepository.findOne.mockResolvedValue(null);

      await expect(service.findOne('uuid-inexistente')).rejects.toThrow('Producto no encontrado');
    });
  });

  describe('update (actualizar)', () => {
    it('debe actualizar un producto', async () => {
      const id = 'uuid-123';
      const dto = { precio: 2.0 };
      const existente = { id, nombre: 'Producto', precio: 5, stock: 20, createdAt: new Date(), updatedAt: new Date() };
      const actualizado = { ...existente, ...dto };
      mockRepository.findOne.mockResolvedValue(existente);
      mockRepository.update.mockResolvedValue(actualizado);

      const resultado = await service.update(id, dto);

      expect(mockRepository.findOne).toHaveBeenCalledWith(id);
      expect(mockRepository.update).toHaveBeenCalledWith(id, dto);
      expect(resultado).toEqual(actualizado);
    });

    it('debe lanzar NotFoundException cuando el producto no existe', async () => {
      const id = 'uuid-123';
      mockRepository.findOne.mockResolvedValue(null);

      await expect(service.update(id, { precio: 2.0 })).rejects.toThrow(
        'Producto con ID uuid-123 no encontrado',
      );
    });

    it('debe lanzar BadRequestException cuando el dto está vacío', async () => {
      const id = 'uuid-123';
      const existente = { id, nombre: 'Producto', precio: 5, stock: 20, createdAt: new Date(), updatedAt: new Date() };
      mockRepository.findOne.mockResolvedValue(existente);

      await expect(service.update(id, {})).rejects.toThrow(
        'Al menos un campo debe ser actualizado',
      );
    });
  });

  describe('remove (eliminar)', () => {
    it('debe eliminar un producto', async () => {
      const id = 'uuid-123';
      const existente = { id, nombre: 'Producto', precio: 5, stock: 20, createdAt: new Date(), updatedAt: new Date() };
      mockRepository.findOne.mockResolvedValue(existente);
      mockRepository.remove.mockResolvedValue(existente);

      const resultado = await service.remove(id);

      expect(mockRepository.findOne).toHaveBeenCalledWith(id);
      expect(mockRepository.remove).toHaveBeenCalledWith(id);
      expect(resultado).toEqual(existente);
    });

    it('debe lanzar NotFoundException cuando el producto no existe', async () => {
      const id = 'uuid-123';
      mockRepository.findOne.mockResolvedValue(null);

      await expect(service.remove(id)).rejects.toThrow(
        'Producto con ID uuid-123 no encontrado',
      );
    });
  });
});
