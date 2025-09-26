import { GetProducto } from '../GetProducto';
import { Productos } from '@domain/entities/productos.entities';

describe('GetProducto', () => {
  let mockProductosRepository: any;
  let getProducto: GetProducto;

  beforeEach(() => {
    mockProductosRepository = {
      obtenerProductoPorId: jest.fn(),
    };

    getProducto = new GetProducto(mockProductosRepository);
  });

  it('debería devolver null si no se pasa un id', async () => {
    const resultado = await getProducto.execute('');
    expect(resultado).toBeNull();
  });

  it('debería devolver null si el producto no existe', async () => {
    mockProductosRepository.obtenerProductoPorId.mockResolvedValue(null);

    const resultado = await getProducto.execute('id-no-existe');

    expect(mockProductosRepository.obtenerProductoPorId).toHaveBeenCalledWith('id-no-existe');
    expect(resultado).toBeNull();
  });

  it('debería devolver el producto si existe', async () => {
    const productoSimulado: Productos = {
      id: 'abc123',
      nombre: 'Producto Test',
      precio: 100,
      stock: 10,
      id_estado: 1,
    };

    mockProductosRepository.obtenerProductoPorId.mockResolvedValue(productoSimulado);

    const resultado = await getProducto.execute('abc123');

    expect(mockProductosRepository.obtenerProductoPorId).toHaveBeenCalledWith('abc123');
    expect(resultado).toEqual(productoSimulado);
  });
});
