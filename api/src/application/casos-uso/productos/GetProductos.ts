import { Inject, Injectable } from '@nestjs/common';
import type { ProductosRepository } from '@domain/repositories/productos.repository';
import { Productos } from '@domain/entities/productos.entities';

@Injectable()
export class GetProductos {
  constructor( @Inject('ProductosRepository') private readonly _productosRepository: ProductosRepository) {}

  /**
   * Caso de uso para obtener todos los productos
   *
   * @returns {Promise<Productos[]>} - Productos obtenidos
   *
   */

  async execute(): Promise<Productos[] | null> {

    const productos = await this._productosRepository.obtenerProductos();

    console.log(productos)

    if (!productos) {
      return null
    }

    return productos
  }
}
