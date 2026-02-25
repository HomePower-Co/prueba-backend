import { Test, TestingModule } from '@nestjs/testing';
import { ProductosController } from './productos.controller';
import { ProductoService } from './productos.service';

describe('ProductosController', () => {
  let controller: ProductosController;

  const mockProductoService = {
    findOne: jest.fn((id) => {
      return {
        id,
        nombre: 'Producto de Prueba',
        precio: 150000,
        stock: 5,
      };
    }),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ProductosController],
      providers: [
        {
          provide: ProductoService,
          useValue: mockProductoService,
        },
      ],
    }).compile();

    controller = module.get<ProductosController>(ProductosController);
  });


  afterEach(() => {
    jest.clearAllMocks();
  });

  it('debería estar definido', () => {
    expect(controller).toBeDefined();
  });
});