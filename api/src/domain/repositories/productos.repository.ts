import { Productos } from '../entities/productos.entities';

export abstract class ProductosRepository {
  /**
   * Repositorio para crear un producto
   * @param {Object} producto - Objeto con los datos del producto a crear
   * @returns {Promise<Productos>} - Promesa que resuelve con el producto creado
   *
   */

  abstract crearProducto(producto: Productos): Promise<Productos>;

  /**
   * Repositorio para obtener todos los productos
   * @returns {Promise<Productos[]>} - Promesa que resuelve con todos los producto en la db
   *
   */

  abstract obtenerProductos(): Promise<Productos[]>;

  /**
   * Repositorio para obtener un producto por su id
   * @param {String} id - Id del producto a obtener
   * @returns {Promise<Productos | null>} - Promesa que resuelve con el producto o null si no existe
   *
   */

  abstract obtenerProductoPorId(id: string): Promise<Productos | null>;

  /**
   * Repositorio para actualiza un producto en especifico
   * @param {String} id - Id del producto a actualizar
   * @param {Object} producto - Objeto con los datos del producto a actualizar
   * @returns {Promise<Productos | null>} - Promesa que resuelve con el producto actualizado o null si no existe
   *
   */

  abstract actualizarProducto(
    id: string,
    producto: Productos,
  ): Promise<Productos | null>;

  /**
   * Repositorio para eliminar un producto por su id
   * @param {String} id - Id del producto a eliminar
   * @returns {Promise<boolean>} - Promesa que resuelve el producto eleminado
   *
   */

  abstract eliminarProducto(id: string): Promise<Productos | null>;

  /**
   * Repositorio buscar un producto por las columnas de la db
   * @param {Object} campos - los campos que vamos a realizar la busqueda
   * @returns {Promise<Productos>} - Promesa que resuelve el producto eleminado
   *
   */

  abstract obtenerProductoCampos(campos: Partial<Productos> ): Promise<Productos | null>;
}
