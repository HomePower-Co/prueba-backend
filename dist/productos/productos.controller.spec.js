"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const testing_1 = require("@nestjs/testing");
const productos_controller_1 = require("./productos.controller");
const productos_service_1 = require("./productos.service");
describe('ProductosController', () => {
    let controller;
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
        const module = await testing_1.Test.createTestingModule({
            controllers: [productos_controller_1.ProductosController],
            providers: [
                {
                    provide: productos_service_1.ProductosService,
                    useValue: mockProductosService,
                },
            ],
        }).compile();
        controller = module.get(productos_controller_1.ProductosController);
    });
    it('Debe de devolver el producto', async () => {
        const dto = { nombre: 'Producto 1', precio: 100, stock: 10 };
        expect(await controller.create(dto)).toEqual({ id: 'uuid-123', ...dto });
    });
});
//# sourceMappingURL=productos.controller.spec.js.map