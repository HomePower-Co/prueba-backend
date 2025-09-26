import { GetProductos } from '../GetProductos';

describe('GetProductos', () => {
  let mockProductosRepository: any;
  let getProductos: GetProductos;

  beforeEach(() => {
    mockProductosRepository = {
      obtenerProductos: jest.fn(),
    };

    getProductos = new GetProductos(mockProductosRepository);
  });

  it('debería obtener la lista de productos', async () => {
    const productosSimulados = [
      {
        id: 'kjfdksjfds',
        nombre: 'Producto 1',
        precio: 12000.12,
        stock: 10,
        id_estado: 1,
      },
      {
        id: 'dsaklskfldkf',
        nombre: 'Producto 2',
        precio: 12000.12,
        stock: 10,
        id_estado: 1,
      },
    ];

    mockProductosRepository.obtenerProductos.mockResolvedValue(
      productosSimulados,
    );

    const resultado = await getProductos.execute();

    expect(mockProductosRepository.obtenerProductos).toHaveBeenCalled();
    expect(resultado).toEqual(productosSimulados);
  });
});
