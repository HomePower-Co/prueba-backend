import { Inject, Injectable } from '@nestjs/common';
import type { ProductosRepository } from '@domain/repositories/productos.repository';
import { Productos } from '@domain/entities/productos.entities';

@Injectable()
export class GetProducto {
  constructor(
    @Inject('ProductosRepository')
    private readonly _productosRepository: ProductosRepository,
  ) {}

  /**
   * Caso de uso para obtener un producto por el id
   *
   * @param {string} id_producto - id del producto a obtener
   * @returns {Promise<Productos>} - Producto obtenido
   *
   */

  async execute(id_producto: String): Promise<Productos | null> {
    if (!id_producto) return null;

    const producto = await this._productosRepository.obtenerProductoPorId(
      id_producto.toString(),
    );

    if (!producto) {
      return null
    }

    return producto
  }
}
