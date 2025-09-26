import { DeleteProductos } from '../DeleteProducto';
import { Productos } from '@domain/entities/productos.entities';

describe('DeleteProductos', () => {
  let mockProductosRepository: any;
  let deleteProductos: DeleteProductos;

  beforeEach(() => {
    mockProductosRepository = {
      eliminarProducto: jest.fn(),
    };

    deleteProductos = new DeleteProductos(mockProductosRepository);
  });

  it('debería retornar null si no se pasa un id', async () => {
    const resultado = await deleteProductos.execute('');
    expect(resultado).toBeNull();
    expect(mockProductosRepository.eliminarProducto).not.toHaveBeenCalled();
  });

  it('debería eliminar el producto correctamente', async () => {
    const productoEliminado: Productos = {
      id: 'prod-456',
      nombre: 'Producto eliminado',
      precio: 100,
      stock: 0,
      id_estado: 0, 
    };

    mockProductosRepository.eliminarProducto.mockResolvedValue(productoEliminado);

    const resultado = await deleteProductos.execute('prod-456');

    expect(mockProductosRepository.eliminarProducto).toHaveBeenCalledWith('prod-456');
    expect(resultado).toEqual(productoEliminado);
  });
});
