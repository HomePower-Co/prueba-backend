"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const testing_1 = require("@nestjs/testing");
const productos_service_1 = require("./productos.service");
const typeorm_1 = require("@nestjs/typeorm");
const producto_entity_1 = require("./entities/producto.entity");
describe('ProductosService', () => {
    let service;
    const mockRepository = {
        create: jest.fn(),
        save: jest.fn(),
        find: jest.fn(),
        findOneBy: jest.fn(),
        remove: jest.fn(),
    };
    beforeEach(async () => {
        const module = await testing_1.Test.createTestingModule({
            providers: [productos_service_1.ProductosService, {
                    provide: (0, typeorm_1.getRepositoryToken)(producto_entity_1.Producto),
                    useValue: mockRepository
                }],
        }).compile();
        service = module.get(productos_service_1.ProductosService);
    });
    it('should be defined', () => {
        expect(service).toBeDefined();
    });
});
//# sourceMappingURL=productos.service.spec.js.map