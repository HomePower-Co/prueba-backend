import { PutCrearProducto } from '../PutProducto';
import { Productos } from '@domain/entities/productos.entities';

describe('PutCrearProducto', () => {
  let mockProductosRepository: any;
  let putCrearProducto: PutCrearProducto;

  beforeEach(() => {
    mockProductosRepository = {
      actualizarProducto: jest.fn(),
    };

    putCrearProducto = new PutCrearProducto(mockProductosRepository);
  });

  it('debería retornar null si los datos están vacíos', async () => {
    const resultado = await putCrearProducto.execute(
      {},
      'a6a43b4c-b929-4807-aafe-fbf937bfe1b6',
    );
    expect(resultado).toBeNull();
    expect(mockProductosRepository.actualizarProducto).not.toHaveBeenCalled();
  });

  it('debería retornar null si el id_producto está vacío', async () => {
    const resultado = await putCrearProducto.execute(
      {
        nombre: 'Producto',
        precio: 100,
        stock: 10,
      },
      '',
    );
    expect(resultado).toBeNull();
    expect(mockProductosRepository.actualizarProducto).not.toHaveBeenCalled();
  });

  it('debería actualizar el producto correctamente', async () => {
    const data = {
      nombre: 'Producto Actualizado',
      precio: 150,
      stock: 5,
    };
    const id_producto = 'prod-123';

    const productoActualizado = new Productos(
      data.nombre,
      data.precio,
      data.stock,
      1,
      id_producto,
    );

    mockProductosRepository.actualizarProducto.mockResolvedValue(
      productoActualizado,
    );

    const resultado = await putCrearProducto.execute(data, id_producto);

    expect(mockProductosRepository.actualizarProducto).toHaveBeenCalledWith(
      id_producto,
      expect.any(Productos), 
    );
    expect(resultado).toEqual(productoActualizado);
  });
});
