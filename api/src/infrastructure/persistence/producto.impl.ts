import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ProductosRepository } from '@domain/repositories/productos.repository';
import { Productos } from '@domain/entities/productos.entities';
import { ProductoOrm } from './producto.orm';

@Injectable()
export class ProductosImpl implements ProductosRepository {
  constructor(
    @InjectRepository(ProductoOrm)
    private readonly productosRepository: Repository<ProductoOrm>,
  ) {}

  /**
   * Crea un nuevo producto en la base de datos.
   * @param {Object} producto - El objeto con el producto a crear.
   * @returns {Promise<Productos>}-  La promesa del producto creado.
   *
   */

  async crearProducto(producto: Productos): Promise<Productos> {
    const nuevoProducto = this.productosRepository.create(producto);

    const guardado = await this.productosRepository.save(nuevoProducto);
    console.log('hola', guardado);
    return new Productos(
      guardado.nombre,
      guardado.precio,
      guardado.stock,
      1,
      guardado.id,
    );
  }

  /**
   * Obtener todos los productos de la base de datos.
   * @returns {Promise<Productos[]>}-  La promesa con los productos creados.
   *
   */

  async obtenerProductos(): Promise<Productos[]> {
    const productos = await this.productosRepository.find({
      where: { estado: { id: 1 } },
      relations: ['estado'],
    });

    return productos.map(
      (producto) =>
        new Productos(
          producto.nombre,
          producto.precio,
          producto.stock,
          producto.estado.id,
          producto.id,
        ),
    );
  }

  /**
   * Obtener un producto por el ID
   * @param {string} id - El ID del producto el cual se quiere obtener.
   * @returns {Promise<Productos | null>}-  La promesa con el producto obtenido.
   */

  async obtenerProductoPorId(id: string): Promise<Productos | null> {
    const producto = await this.productosRepository.findOne({
      where: { id, estado: { id: 1 } },
      relations: ['estado'],
    });

    if (!producto) {
      return null;
    }

    return new Productos(
      producto.nombre,
      producto.precio,
      producto.stock,
      producto.estado.id,
      producto.id,
    );
  }

  /** 
   * Actualizar un producto por el ID 
   * @param {string} id - El ID del producto el cual se va actualizar.
   * @param {Object} producto - Objeto con los campos los cuales se van actualiza.
   * @return {Promise<Productos>}-  La promesa con el producto actualizado.
   * 
  
  */

  async actualizarProducto(
    id: string,
    producto: Productos,
  ): Promise<Productos> {
  const productoExistente = await this.productosRepository.findOne({
    where: { id, estado: { id: 1 } },
    relations: ['estado'],
  });

  if (!productoExistente) {
    throw new Error('El producto no existe o está inactivo');
  }

  await this.productosRepository.update(id, {
    nombre: producto.nombre,
    precio: producto.precio,
    stock: producto.stock,
    estado: { id: producto.id_estado }, 
  });

  const productoActualizado = await this.productosRepository.findOne({
    where: { id },
    relations: ['estado'],
  });

  if (!productoActualizado) {
    throw new Error('Error al obtener el producto actualizado');
  }

  return new Productos(
    productoActualizado.nombre,
    productoActualizado.precio,
    productoActualizado.stock,
    productoActualizado.estado.id,
    productoActualizado.id,
  );
  }

  /**
   * Eliminar un producto por el ID (cambio de estado a inactivo)
   * @param {string} id - El ID del producto el cual se quiere eliminar.
   * @returns {Promise<void>} - La promesa de la eliminación del producto.
   */

  async eliminarProducto(id: string): Promise<Productos> {
    const producto = await this.productosRepository.findOne({
      where: { id, estado: { id: 1 } },
      relations: ['estado'],
    });

    if (!producto) {
      throw new Error('El producto no existe');
    }

    

    await this.productosRepository.update(id, { estado: { id: 2 } });

    return new Productos(
      producto.nombre,
      producto.precio,
      producto.stock,
      producto.estado.id,
      producto.id,
    );
  }

  /** 
   * Obtener un producto por alguna columna de la tabla
   * @param {Object} campos - Objeto con los campos los cuales se va realizar la búsqueda.
   * @return {Promise<Productos>}-  La promesa con el producto obtenido.
   * 
  
  */

  async obtenerProductoCampos(campos: Partial<Productos>): Promise<Productos | null> {
    const producto = await this.productosRepository.findOne({
      where: campos,
      relations: ['estado'],
    });

    if (!producto) {
      return null;
    }

    return new Productos(
      producto.nombre,
      producto.precio,
      producto.stock,
      producto.estado.id,
      producto.id,
    );
  }
}
