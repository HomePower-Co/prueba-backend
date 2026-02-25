import { Test, TestingModule } from '@nestjs/testing';
import { ProductosController } from './productos.controller';
import { ProductosService } from './productos.service';


describe('ProductosController', () => {
  let controller: ProductosController;
  
  const mockProductosService = {

  create: jest.fn(dto => Promise.resolve({ id: 'uuid-123', ...dto })),


  findAll: jest.fn(() => Promise.resolve([
    { id: 'uuid-123', nombre: 'Producto 1', precio: 100, stock: 10 }
  ])),


  findOne: jest.fn(id => Promise.resolve({ id, nombre: 'Producto 1', precio: 100, stock: 10 })),


  update: jest.fn((id, dto) => Promise.resolve({ id, ...dto })),

  remove: jest.fn(id => Promise.resolve({ message: `Producto con id ${id} eliminado correctamente` })),
};
  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ProductosController],
      providers: [
        {
          provide: ProductosService,
          useValue: mockProductosService,
        },
      ],
    }).compile();

    controller = module.get<ProductosController>(ProductosController);
  });

  it('Debe de devolver el producto', async () => {
    const dto={nombre: 'Producto 1', precio: 100, stock: 10};
    expect(await controller.create(dto)).toEqual({ id: 'uuid-123', ...dto });
  });
});
