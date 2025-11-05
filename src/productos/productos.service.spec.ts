import { Test, TestingModule } from '@nestjs/testing';
import { ProductosService } from './productos.service';
import { PrismaService } from '../prisma/prisma.service';
import { AppException } from '../common/exceptions/app.exception';
import { CreateProductoDto } from './dto/create-producto.dto';
import { UpdateProductoDto } from './dto/update-producto.dto';
import { PaginationDto } from '../common/dto/pagination.dto';

describe('ProductosService', () => {
  let service: ProductosService;

  const mockProducto = {
    id: '123e4567-e89b-12d3-a456-426614174000',
    nombre: 'Laptop HP',
    precio: 999.99,
    stock: 10,
    deletedAt: null,
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01'),
  };

  const mockPrismaService = {
    producto: {
      create: jest.fn(),
      findFirst: jest.fn(),
      findMany: jest.fn(),
      findUnique: jest.fn(),
      update: jest.fn(),
      delete: jest.fn(),
      count: jest.fn(),
    },
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ProductosService,
        {
          provide: PrismaService,
          useValue: mockPrismaService,
        },
      ],
    }).compile();

    service = module.get<ProductosService>(ProductosService);

    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('create', () => {
    const createDto: CreateProductoDto = {
      nombre: 'Laptop HP',
      precio: 999.99,
      stock: 10,
    };

    it('should create a new producto successfully', async () => {
      mockPrismaService.producto.findFirst.mockResolvedValue(null);
      mockPrismaService.producto.create.mockResolvedValue(mockProducto);

      const result = await service.create(createDto);

      expect(result).toEqual(mockProducto);
      expect(mockPrismaService.producto.findFirst).toHaveBeenCalledWith({
        where: { nombre: createDto.nombre, deletedAt: null },
      });
      expect(mockPrismaService.producto.create).toHaveBeenCalledWith({
        data: createDto,
      });
    });

    it('should throw AppException if producto with same name exists', async () => {
      mockPrismaService.producto.findFirst.mockResolvedValue(mockProducto);

      await expect(service.create(createDto)).rejects.toThrow(AppException);
      await expect(service.create(createDto)).rejects.toThrow(
        `Ya existe un producto con el nombre "${createDto.nombre}"`,
      );

      expect(mockPrismaService.producto.create).not.toHaveBeenCalled();
    });
  });

  describe('findAll', () => {
    const paginationDto: PaginationDto = { page: 1, limit: 10 };

    it('should return paginated productos', async () => {
      const productos = [mockProducto];
      mockPrismaService.producto.findMany.mockResolvedValue(productos);
      mockPrismaService.producto.count.mockResolvedValue(1);

      const result = await service.findAll(paginationDto);

      expect(result).toEqual({
        data: productos,
        meta: {
          total: 1,
          page: 1,
          limit: 10,
          totalPages: 1,
          hasNextPage: false,
          hasPreviousPage: false,
        },
      });

      expect(mockPrismaService.producto.findMany).toHaveBeenCalledWith({
        where: { deletedAt: null },
        orderBy: { createdAt: 'desc' },
        skip: 0,
        take: 10,
      });
    });

    it('should handle pagination correctly', async () => {
      const paginationDto: PaginationDto = { page: 2, limit: 5 };
      mockPrismaService.producto.findMany.mockResolvedValue([]);
      mockPrismaService.producto.count.mockResolvedValue(15);

      const result = await service.findAll(paginationDto);

      expect(result.meta).toEqual({
        total: 15,
        page: 2,
        limit: 5,
        totalPages: 3,
        hasNextPage: true,
        hasPreviousPage: true,
      });

      expect(mockPrismaService.producto.findMany).toHaveBeenCalledWith({
        where: { deletedAt: null },
        orderBy: { createdAt: 'desc' },
        skip: 5,
        take: 5,
      });
    });
  });

  describe('findOne', () => {
    it('should return a producto by id', async () => {
      mockPrismaService.producto.findFirst.mockResolvedValue(mockProducto);

      const result = await service.findOne(mockProducto.id);

      expect(result).toEqual(mockProducto);
      expect(mockPrismaService.producto.findFirst).toHaveBeenCalledWith({
        where: { id: mockProducto.id, deletedAt: null },
      });
    });

    it('should throw AppException if producto not found', async () => {
      const nonExistentId = 'non-existent-id';
      mockPrismaService.producto.findFirst.mockResolvedValue(null);

      await expect(service.findOne(nonExistentId)).rejects.toThrow(
        AppException,
      );
      await expect(service.findOne(nonExistentId)).rejects.toThrow(
        `Producto con ID ${nonExistentId} no encontrado`,
      );
    });
  });

  describe('update', () => {
    const updateDto: UpdateProductoDto = {
      precio: 899.99,
      stock: 15,
    };

    it('should update a producto successfully', async () => {
      const updatedProducto = { ...mockProducto, ...updateDto };
      mockPrismaService.producto.findFirst.mockResolvedValue(mockProducto);
      mockPrismaService.producto.update.mockResolvedValue(updatedProducto);

      const result = await service.update(mockProducto.id, updateDto);

      expect(result).toEqual(updatedProducto);
      expect(mockPrismaService.producto.update).toHaveBeenCalledWith({
        where: { id: mockProducto.id },
        data: updateDto,
      });
    });

    it('should throw AppException if producto not found', async () => {
      mockPrismaService.producto.findFirst.mockResolvedValue(null);

      await expect(
        service.update('non-existent-id', updateDto),
      ).rejects.toThrow(AppException);
    });

    it('should throw AppException if updating to duplicate name', async () => {
      const updateWithName: UpdateProductoDto = {
        nombre: 'Producto Duplicado',
      };
      const otherProducto = {
        ...mockProducto,
        id: 'other-id',
        nombre: 'Producto Duplicado',
      };

      // findOne: verificar que el producto existe
      mockPrismaService.producto.findFirst.mockResolvedValueOnce(mockProducto);
      // Verificar nombre duplicado
      mockPrismaService.producto.findFirst.mockResolvedValueOnce(otherProducto);

      await expect(
        service.update(mockProducto.id, updateWithName),
      ).rejects.toThrow(AppException);

      expect(mockPrismaService.producto.update).not.toHaveBeenCalled();
    });
  });

  describe('remove', () => {
    it('should soft delete a producto with zero stock', async () => {
      const productoWithoutStock = { ...mockProducto, stock: 0 };
      const deletedDate = new Date();
      mockPrismaService.producto.findFirst.mockResolvedValue(
        productoWithoutStock,
      );
      mockPrismaService.producto.update.mockResolvedValue({
        ...productoWithoutStock,
        deletedAt: deletedDate,
      });

      const result = await service.remove(mockProducto.id);

      expect(result).toEqual({
        message: `Producto con ID ${mockProducto.id} eliminado exitosamente`,
      });
      expect(mockPrismaService.producto.update).toHaveBeenCalledTimes(1);
    });

    it('should throw AppException if producto has stock', async () => {
      mockPrismaService.producto.findFirst.mockResolvedValue(mockProducto);

      await expect(service.remove(mockProducto.id)).rejects.toThrow(
        AppException,
      );
      await expect(service.remove(mockProducto.id)).rejects.toThrow(
        /tiene 10 unidades en stock/,
      );

      expect(mockPrismaService.producto.update).not.toHaveBeenCalled();
    });

    it('should throw AppException if producto not found', async () => {
      mockPrismaService.producto.findFirst.mockResolvedValue(null);

      await expect(service.remove('non-existent-id')).rejects.toThrow(
        AppException,
      );
    });
  });
});
