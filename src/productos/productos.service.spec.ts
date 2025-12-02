import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import {
  NotFoundException,
  BadRequestException,
  InternalServerErrorException,
} from '@nestjs/common';
import { ProductosService } from './productos.service';
import { Producto } from './productos.entity';
import { CreateProductoDto } from './dto/create-producto.dto';
import { UpdateProductoDto } from './dto/update-producto.dto';

describe('ProductosService', () => {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  let repository: Repository<Producto>;
  let service: ProductosService;

  const mockProducto: Producto = {
    id: '123e4567-e89b-12d3-a456-426614174000',
    nombre: 'Producto Test',
    precio: 100.5,
    stock: 10,
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  const mockRepository = {
    create: jest.fn(),
    save: jest.fn(),
    find: jest.fn(),
    findOne: jest.fn(),
    remove: jest.fn(),
  };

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

    // Limpiar mocks antes de cada prueba
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('create', () => {
    it('debe crear un producto exitosamente', async () => {
      const createProductoDto: CreateProductoDto = {
        nombre: 'Producto Test',
        precio: 100.5,
        stock: 10,
      };

      mockRepository.create.mockReturnValue(mockProducto);
      mockRepository.save.mockResolvedValue(mockProducto);

      const result = await service.create(createProductoDto);

      expect(result).toEqual(mockProducto);
      expect(mockRepository.create).toHaveBeenCalledWith(createProductoDto);
      expect(mockRepository.save).toHaveBeenCalledWith(mockProducto);
    });

    it('debe lanzar InternalServerErrorException si falla la creación', async () => {
      const createProductoDto: CreateProductoDto = {
        nombre: 'Producto Test',
        precio: 100.5,
        stock: 10,
      };

      mockRepository.create.mockReturnValue(mockProducto);
      mockRepository.save.mockRejectedValue(new Error('Database error'));

      await expect(service.create(createProductoDto)).rejects.toThrow(
        InternalServerErrorException,
      );
    });
  });

  describe('findAll', () => {
    it('debe retornar un array de productos', async () => {
      const productos = [mockProducto, { ...mockProducto, id: 'otro-uuid' }];
      mockRepository.find.mockResolvedValue(productos);

      const result = await service.findAll();

      expect(result).toEqual(productos);
      expect(mockRepository.find).toHaveBeenCalledWith({
        order: { createdAt: 'DESC' },
      });
    });

    it('debe lanzar InternalServerErrorException si falla la búsqueda', async () => {
      mockRepository.find.mockRejectedValue(new Error('Database error'));

      await expect(service.findAll()).rejects.toThrow(
        InternalServerErrorException,
      );
    });
  });

  describe('findOne', () => {
    it('debe retornar un producto por ID', async () => {
      mockRepository.findOne.mockResolvedValue(mockProducto);

      const result = await service.findOne(mockProducto.id);

      expect(result).toEqual(mockProducto);
      expect(mockRepository.findOne).toHaveBeenCalledWith({
        where: { id: mockProducto.id },
      });
    });

    it('debe lanzar BadRequestException si el ID no es un UUID válido', async () => {
      await expect(service.findOne('invalid-uuid')).rejects.toThrow(
        BadRequestException,
      );
    });

    it('debe lanzar NotFoundException si el producto no existe', async () => {
      mockRepository.findOne.mockResolvedValue(null);

      await expect(service.findOne(mockProducto.id)).rejects.toThrow(
        NotFoundException,
      );
    });

    it('debe lanzar InternalServerErrorException si falla la búsqueda', async () => {
      mockRepository.findOne.mockRejectedValue(new Error('Database error'));

      await expect(service.findOne(mockProducto.id)).rejects.toThrow(
        InternalServerErrorException,
      );
    });
  });

  describe('update', () => {
    it('debe actualizar un producto exitosamente', async () => {
      const updateProductoDto: UpdateProductoDto = {
        nombre: 'Producto Actualizado',
        precio: 150.75,
      };

      const updatedProducto = {
        ...mockProducto,
        ...updateProductoDto,
      };

      mockRepository.findOne.mockResolvedValue(mockProducto);
      mockRepository.save.mockResolvedValue(updatedProducto);

      const result = await service.update(mockProducto.id, updateProductoDto);

      expect(result).toEqual(updatedProducto);
      expect(mockRepository.save).toHaveBeenCalled();
    });

    it('debe lanzar BadRequestException si el ID no es válido', async () => {
      await expect(
        service.update('invalid-uuid', { nombre: 'Test' }),
      ).rejects.toThrow(BadRequestException);
    });

    it('debe lanzar NotFoundException si el producto no existe', async () => {
      mockRepository.findOne.mockResolvedValue(null);

      await expect(
        service.update(mockProducto.id, { nombre: 'Test' }),
      ).rejects.toThrow(NotFoundException);
    });

    it('debe lanzar InternalServerErrorException si falla la actualización', async () => {
      mockRepository.findOne.mockResolvedValue(mockProducto);
      mockRepository.save.mockRejectedValue(new Error('Database error'));

      await expect(
        service.update(mockProducto.id, { nombre: 'Test' }),
      ).rejects.toThrow(InternalServerErrorException);
    });
  });

  describe('remove', () => {
    it('debe eliminar un producto exitosamente', async () => {
      mockRepository.findOne.mockResolvedValue(mockProducto);
      mockRepository.remove.mockResolvedValue(mockProducto);

      await service.remove(mockProducto.id);

      expect(mockRepository.remove).toHaveBeenCalledWith(mockProducto);
    });

    it('debe lanzar BadRequestException si el ID no es válido', async () => {
      await expect(service.remove('invalid-uuid')).rejects.toThrow(
        BadRequestException,
      );
    });

    it('debe lanzar NotFoundException si el producto no existe', async () => {
      mockRepository.findOne.mockResolvedValue(null);

      await expect(service.remove(mockProducto.id)).rejects.toThrow(
        NotFoundException,
      );
    });

    it('debe lanzar InternalServerErrorException si falla la eliminación', async () => {
      mockRepository.findOne.mockResolvedValue(mockProducto);
      mockRepository.remove.mockRejectedValue(new Error('Database error'));

      await expect(service.remove(mockProducto.id)).rejects.toThrow(
        InternalServerErrorException,
      );
    });
  });
});
