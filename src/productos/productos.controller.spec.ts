import { Test, TestingModule } from '@nestjs/testing';
import { ProductosController } from './productos.controller';
import { ProductosService } from './productos.service';

describe('ProductosController', () => {
  let controller: ProductosController;
  let service: ProductosService;

  const mockService = {
    create: jest.fn(),
    findAll: jest.fn(),
    findOne: jest.fn(),
    update: jest.fn(),
    remove: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ProductosController],
      providers: [
        {
          provide: ProductosService,
          useValue: mockService,
        },
      ],
    }).compile();

    controller = module.get<ProductosController>(ProductosController);
    service = module.get<ProductosService>(ProductosService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('debe estar definido', () => {
    expect(controller).toBeDefined();
  });

  describe('create (crear)', () => {
    it('debe llamar a service.create con el dto', async () => {
      const dto = { nombre: 'Producto', precio: 10, stock: 50 };
      const esperado = { id: 'uuid-1', ...dto, createdAt: new Date(), updatedAt: new Date() };
      mockService.create.mockResolvedValue(esperado);

      const resultado = await controller.create(dto);

      expect(mockService.create).toHaveBeenCalledWith(dto);
      expect(resultado).toEqual(esperado);
    });
  });

  describe('findAll (listar todos)', () => {
    it('debe llamar a service.findAll', async () => {
      const esperado = [{ id: 'uuid-1', nombre: 'P1', precio: 5, stock: 10, createdAt: new Date(), updatedAt: new Date() }];
      mockService.findAll.mockResolvedValue(esperado);

      const resultado = await controller.findAll();

      expect(mockService.findAll).toHaveBeenCalled();
      expect(resultado).toEqual(esperado);
    });
  });

  describe('findOne (obtener uno)', () => {
    it('debe llamar a service.findOne con el id', async () => {
      const id = 'uuid-123';
      const esperado = { id, nombre: 'Producto', precio: 15, stock: 30, createdAt: new Date(), updatedAt: new Date() };
      mockService.findOne.mockResolvedValue(esperado);

      const resultado = await controller.findOne(id);

      expect(mockService.findOne).toHaveBeenCalledWith(id);
      expect(resultado).toEqual(esperado);
    });
  });

  describe('update (actualizar)', () => {
    it('debe llamar a service.update con id y dto', async () => {
      const id = 'uuid-123';
      const dto = { precio: 20 };
      const esperado = { id, nombre: 'Producto', precio: 20, stock: 30, createdAt: new Date(), updatedAt: new Date() };
      mockService.update.mockResolvedValue(esperado);

      const resultado = await controller.update(id, dto);

      expect(mockService.update).toHaveBeenCalledWith(id, dto);
      expect(resultado).toEqual(esperado);
    });
  });

  describe('remove (eliminar)', () => {
    it('debe llamar a service.remove con el id', async () => {
      const id = 'uuid-123';
      const esperado = { id, nombre: 'Producto', precio: 15, stock: 30, createdAt: new Date(), updatedAt: new Date() };
      mockService.remove.mockResolvedValue(esperado);

      const resultado = await controller.remove(id);

      expect(mockService.remove).toHaveBeenCalledWith(id);
      expect(resultado).toEqual(esperado);
    });
  });
});

