import { NotFoundException, BadRequestException } from '@nestjs/common';

export class ProductoNotFoundException extends NotFoundException {
  constructor(id: string) {
    super(`Producto con id ${id} no encontrado.`);
  }
}

export class ProductoBadRequestException extends BadRequestException {
  constructor(message: string) {
    super(message);
  }
}
