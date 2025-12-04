import { Test, TestingModule } from '@nestjs/testing';
import { ProductsController } from './products.controller';
import { ProductsService } from './products.service';

describe('ProductsController', () => {
  let controller: ProductsController;
  let service: jest.Mocked<ProductsService>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ProductsController],
      providers: [
        {
          provide: ProductsService,
          useValue: {
            create: jest.fn(),
            findAll: jest.fn(),
            findOne: jest.fn(),
            update: jest.fn(),
            remove: jest.fn(),
          },
        },
      ],
    }).compile();

    controller = module.get<ProductsController>(ProductsController);
    service = module.get(ProductsService);
  });

  it('should proxy create', async () => {
    const dto: any = { nombre: 'N', precio: '1.00', stock: 1 };
    service.create.mockResolvedValue({ id: '1', ...dto });
    await expect(controller.create(dto)).resolves.toEqual({ id: '1', ...dto });
    expect(service.create).toHaveBeenCalledWith(dto);
  });

  it('should proxy findAll', async () => {
    service.findAll.mockResolvedValue([{ id: '1' } as any]);
    await expect(controller.findAll()).resolves.toEqual([{ id: '1' } as any]);
  });

  it('should proxy findOne', async () => {
    service.findOne.mockResolvedValue({ id: '1' } as any);
    await expect(controller.findOne('1')).resolves.toEqual({ id: '1' } as any);
    expect(service.findOne).toHaveBeenCalledWith('1');
  });

  it('should proxy update', async () => {
    const dto: any = { nombre: 'X' };
    service.update.mockResolvedValue({ id: '1', ...dto } as any);
    await expect(controller.update('1', dto)).resolves.toEqual({ id: '1', ...dto });
    expect(service.update).toHaveBeenCalledWith('1', dto);
  });

  it('should proxy remove', async () => {
    service.remove.mockResolvedValue({ deleted: true } as any);
    await expect(controller.remove('1')).resolves.toEqual({ deleted: true });
    expect(service.remove).toHaveBeenCalledWith('1');
  });
});
