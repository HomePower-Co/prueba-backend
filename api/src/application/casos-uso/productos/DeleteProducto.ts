import { Inject, Injectable } from '@nestjs/common';
import type { ProductosRepository } from '@domain/repositories/productos.repository';
import { Productos } from '@domain/entities/productos.entities';

@Injectable()
export class DeleteProductos {
  constructor(
    @Inject('ProductosRepository') 
    private readonly _productosRepository: ProductosRepository,
  ) {}

  /**
   * Caso de uso para eliminar un producto por el id (soft delete)
   *
   * @param {string} id_producto - id del producto a obtener
   * @returns {Promise<Productos>} - Producto obtenido
   *
   */

  async execute(id_producto: String): Promise<Productos | null> {
    if (!id_producto) return null;

    return this._productosRepository.eliminarProducto(id_producto.toString());
  }
}
