import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ProductosService } from './productos.service';
import { Producto } from './entities/producto.entity';
import { NotFoundException, BadRequestException } from '@nestjs/common';

describe('ProductosService', () => {
  let service: ProductosService;
  let mockRepository: jest.Mocked<Repository<Producto>>;

  const mockProducto: Producto = {
    id: '550e8400-e29b-41d4-a716-446655440000',
    nombre: 'Producto Test',
    precio: 99.99,
    stock: 10,
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ProductosService,
        {
          provide: getRepositoryToken(Producto),
          useValue: {
            create: jest.fn(),
            save: jest.fn(),
            find: jest.fn(),
            findOne: jest.fn(),
            remove: jest.fn(),
          },
        },
      ],
    }).compile();

    service = module.get<ProductosService>(ProductosService);
    mockRepository = module.get<jest.Mocked<Repository<Producto>>>(
      getRepositoryToken(Producto),
    );
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('create', () => {
    it('should create a producto successfully', async () => {
      const createDto = {
        nombre: 'Producto Test',
        precio: 99.99,
        stock: 10,
      };

      mockRepository.create.mockReturnValue(mockProducto);
      mockRepository.save.mockResolvedValue(mockProducto);

      const result = await service.create(createDto);

      expect(result).toEqual(mockProducto);
      expect(mockRepository.create).toHaveBeenCalledWith(createDto);
      expect(mockRepository.save).toHaveBeenCalledWith(mockProducto);
    });

    it('should throw BadRequestException on save error', async () => {
      const createDto = {
        nombre: 'Producto Test',
        precio: 99.99,
        stock: 10,
      };

      mockRepository.create.mockReturnValue(mockProducto);
      mockRepository.save.mockRejectedValue(new Error('Database error'));

      await expect(service.create(createDto)).rejects.toThrow(
        BadRequestException,
      );
    });
  });

  describe('findAll', () => {
    it('should return all productos', async () => {
      mockRepository.find.mockResolvedValue([mockProducto]);

      const result = await service.findAll();

      expect(result).toEqual([mockProducto]);
      expect(mockRepository.find).toHaveBeenCalled();
    });

    it('should return empty array when no productos exist', async () => {
      mockRepository.find.mockResolvedValue([]);

      const result = await service.findAll();

      expect(result).toEqual([]);
    });
  });

  describe('findOne', () => {
    it('should return a producto by id', async () => {
      mockRepository.findOne.mockResolvedValue(mockProducto);

      const result = await service.findOne(mockProducto.id);

      expect(result).toEqual(mockProducto);
      expect(mockRepository.findOne).toHaveBeenCalledWith({
        where: { id: mockProducto.id },
      });
    });

    it('should throw NotFoundException when producto not found', async () => {
      mockRepository.findOne.mockResolvedValue(null);

      await expect(service.findOne('non-existent-id')).rejects.toThrow(
        NotFoundException,
      );
    });
  });

  describe('update', () => {
    it('should update a producto successfully', async () => {
      const updateDto = { nombre: 'Updated Producto' };
      const updatedProducto = { ...mockProducto, ...updateDto };

      mockRepository.findOne.mockResolvedValue(mockProducto);
      mockRepository.save.mockResolvedValue(updatedProducto);

      const result = await service.update(mockProducto.id, updateDto);

      expect(result).toEqual(updatedProducto);
      expect(mockRepository.save).toHaveBeenCalled();
    });

    it('should throw NotFoundException when producto not found', async () => {
      mockRepository.findOne.mockResolvedValue(null);

      await expect(
        service.update('non-existent-id', { nombre: 'Updated' }),
      ).rejects.toThrow(NotFoundException);
    });
  });

  describe('remove', () => {
    it('should remove a producto successfully', async () => {
      mockRepository.findOne.mockResolvedValue(mockProducto);
      mockRepository.remove.mockResolvedValue(mockProducto);

      const result = await service.remove(mockProducto.id);

      expect(result).toEqual({
        message: `Producto con ID ${mockProducto.id} eliminado exitosamente`,
      });
      expect(mockRepository.remove).toHaveBeenCalledWith(mockProducto);
    });

    it('should throw NotFoundException when producto not found', async () => {
      mockRepository.findOne.mockResolvedValue(null);

      await expect(service.remove('non-existent-id')).rejects.toThrow(
        NotFoundException,
      );
    });
  });
});
