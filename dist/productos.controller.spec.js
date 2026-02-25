"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const testing_1 = require("@nestjs/testing");
const productos_controller_1 = require("./productos.controller");
const productos_service_1 = require("./productos.service");
describe('ProductosController', () => {
    let controller;
    beforeEach(async () => {
        const module = await testing_1.Test.createTestingModule({
            controllers: [productos_controller_1.ProductosController],
            providers: [productos_service_1.ProductosService],
        }).compile();
        controller = module.get(productos_controller_1.ProductosController);
    });
    it('should be defined', () => {
        expect(controller).toBeDefined();
    });
});
//# sourceMappingURL=productos.controller.spec.js.map