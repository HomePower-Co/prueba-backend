import { CreateProductoDto } from './dto/create-producto.dto';
import { UpdateProductoDto } from './dto/update-producto.dto';
import { Repository } from 'typeorm';
import { Producto } from './entities/producto.entity';
export declare class ProductosService {
    private productoRepository;
    private readonly logger;
    constructor(productoRepository: Repository<Producto>);
    create(createProductoDto: CreateProductoDto): Promise<Producto>;
    findAll(): Promise<Producto[]>;
    findOne(id: string): Promise<Producto>;
    update(id: string, updateProductoDto: UpdateProductoDto): Promise<Producto>;
    remove(id: string): Promise<void | {
        message: string;
    }>;
    private exception;
}
