"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const testing_1 = require("@nestjs/testing");
const productos_service_1 = require("./productos.service");
describe('ProductosService', () => {
    let service;
    beforeEach(async () => {
        const module = await testing_1.Test.createTestingModule({
            providers: [productos_service_1.ProductosService],
        }).compile();
        service = module.get(productos_service_1.ProductosService);
    });
    it('should be defined', () => {
        expect(service).toBeDefined();
    });
});
//# sourceMappingURL=productos.service.spec.js.map