/*import { Test, TestingModule } from '@nestjs/testing';
import { ProductoService } from './productos.service';

describe('ProductosService', () => {
  let service: ProductoService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ProductoService],
    }).compile();

    service = module.get<ProductoService>(ProductoService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});*/

import { Test, TestingModule } from '@nestjs/testing';
import { ProductoService } from './productos.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Producto } from './entities/producto.entity';
import { NotFoundException } from '@nestjs/common';

describe('ProductoService', () => {
  let service: ProductoService;

  // 1. Creamos el Mock del Repositorio de TypeORM
  // Solo definimos los métodos que nuestro servicio realmente llama
  const mockProductoRepository = {
    findOneBy: jest.fn(),
    create: jest.fn(),
    save: jest.fn(),
    find: jest.fn(),
  };

  beforeEach(async () => {
    // 2. Configuramos el módulo de pruebas
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ProductoService,
        {
          // Le decimos a NestJS: "Cuando el servicio pida el repositorio de Producto, 
          // entrégale este mock en lugar de conectar a la base de datos real"
          provide: getRepositoryToken(Producto),
          useValue: mockProductoRepository,
        },
      ],
    }).compile();

    service = module.get<ProductoService>(ProductoService);
  });

  // Limpiamos los mocks después de cada prueba para que no interfieran entre sí
  afterEach(() => {
    jest.clearAllMocks();
  });

  it('debería estar el servicio definido', () => {
    expect(service).toBeDefined();
  });

  // 3. Agrupamos las pruebas del método findOne
  describe('findOne', () => {
    const mockId = 'a62f558f-c77a-408f-9b47-53a6f635a8b6';

    it('debería retornar un producto si el ID existe en la base de datos', async () => {
      // Dato de prueba simulado
      const expectedProduct = {
        id: mockId,
        nombre: 'Laptop i7 16GB RAM',
        precio: 4500000,
        stock: 5
      };

      // Configuramos el mock para que devuelva este producto cuando llamen a findOneBy
      mockProductoRepository.findOneBy.mockResolvedValue(expectedProduct);

      // Ejecutamos el método
      const result = await service.findOne(mockId);

      // Afirmaciones (Assertions)
      expect(result).toEqual(expectedProduct);
      expect(mockProductoRepository.findOneBy).toHaveBeenCalledWith({ id: mockId });
      expect(mockProductoRepository.findOneBy).toHaveBeenCalledTimes(1);
    });

    it('debería lanzar NotFoundException si el producto no existe', async () => {
      // Configuramos el mock para que devuelva null (simulando que no lo encontró)
      mockProductoRepository.findOneBy.mockResolvedValue(null);

      // Verificamos que al ejecutar el método, la promesa sea rechazada con esa excepción específica
      await expect(service.findOne(mockId)).rejects.toThrow(NotFoundException);
      expect(mockProductoRepository.findOneBy).toHaveBeenCalledWith({ id: mockId });
    });
  });
});