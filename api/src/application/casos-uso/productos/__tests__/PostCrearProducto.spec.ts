import { PostCrearProducto } from '../PostCrearProducto';

describe('PostCrearProducto', () => {
  let mockProductosRepository: any;
  let postCrearProducto: PostCrearProducto;

  beforeEach(() => {
    mockProductosRepository = {
      obtenerProductoCampos: jest.fn(),
      crearProducto: jest.fn(),
    };

    postCrearProducto = new PostCrearProducto(mockProductosRepository);
  });

  it('debería crear un producto correctamente', async () => {
    mockProductosRepository.obtenerProductoCampos.mockResolvedValue(null);

    // Act: ejecuta el caso de uso
    const data = {
      nombre: 'Pollo entero 2',
      precio: 12000.12,
      stock: 10,
    };
    await postCrearProducto.execute(data);

    expect(mockProductosRepository.obtenerProductoCampos).toHaveBeenCalledWith({
      nombre: data.nombre,
    });

    expect(mockProductosRepository.crearProducto).toHaveBeenCalled();
  });
});
