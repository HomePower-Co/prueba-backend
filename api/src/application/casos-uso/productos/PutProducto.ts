import { Inject, Injectable } from '@nestjs/common';
import type { ProductosRepository } from '@domain/repositories/productos.repository';
import { Productos } from '@domain/entities/productos.entities';

@Injectable()
export class PutCrearProducto {
  constructor( @Inject('ProductosRepository') private readonly _productosRepository: ProductosRepository) {}

  /**
   * Caso de uso para modificar un producto
   *
   * @param {Object} data - datos del producto a actualizar
   * @param {string} id_producto - id del producto a actualizar
   * @returns {Promise<Productos>} - Producto modificado
   *
   */

  async execute(
    data: { nombre: string; precio: number; stock: number },
    id_producto: string,
  ): Promise<Productos | null> {
    if (Object.keys(data).length == 0) return null;

    if (!id_producto) return null;

    const producto = new Productos(
      data.nombre,
      data.precio,
      data.stock,
      1,
      id_producto,
    );

    return this._productosRepository.actualizarProducto(id_producto, producto);
  }
}
