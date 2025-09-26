import { Inject, Injectable } from '@nestjs/common';
import type { ProductosRepository } from '@domain/repositories/productos.repository';
import { Productos } from '@domain/entities/productos.entities';

@Injectable()
export class PostCrearProducto {
  constructor(
    @Inject('ProductosRepository')
    private readonly _productosRepository: ProductosRepository,
  ) {}

  /**
   * Caso de uso para crear un producto
   *
   * @param {Object} data - Producto a crear
   * @returns {Promise<Productos>} - Producto creado
   *
   */

  async execute(data: {
    nombre: string;
    precio: number;
    stock: number;
  }): Promise<Productos | null> {
    console.log('caso de uso', Object.keys(data).length);
    if (Object.keys(data).length === 0) return null;

    const validarProducto =
      await this._productosRepository.obtenerProductoCampos({
        nombre: data.nombre,
      });

    if (validarProducto) {
      return null;
    }

    const producto = new Productos(
      data.nombre,
      data.precio,
      data.stock,
      1,
      undefined,
    );

    console.log('caso de uso', producto);

    return await this._productosRepository.crearProducto(producto);
  }
}
