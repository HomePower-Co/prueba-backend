import { BadRequestException, Injectable,Logger, NotFoundException } from '@nestjs/common';
import { CreateProductoDto } from './dto/create-producto.dto';
import { UpdateProductoDto } from './dto/update-producto.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Producto } from './entities/producto.entity';


@Injectable()
export class ProductosService {
  private readonly logger=new Logger('ProductosService');
 constructor(
    @InjectRepository(Producto)
    private productoRepository: Repository<Producto>,
  ) { }
 

 //Método para crear un nuevo producto
 async create(createProductoDto: CreateProductoDto) {
    try{
      const producto = this.productoRepository.create(createProductoDto);
      return await this.productoRepository.save(producto);
    } catch (error) {
      this.exception(error);
    }
  }

//Método para obtener todos los productos
 async findAll() {
    try{
      return await this.productoRepository.find();
    }
    catch (error) {
      this.exception(error);
    }
  }


  //Método para obtener un producto por su id
  async findOne(id: string) {
    try {
      const producto = await this.productoRepository.findOneBy({id});
      if(!producto) {
        throw new NotFoundException(`Producto con id ${id} no encontrado`);
      }
      return producto;
    } catch (error) {
      this.exception(error);
    }
  }


//Método para actualizar un producto por su id
 async update(id: string, updateProductoDto: UpdateProductoDto) {
   try {
     const producto = await this.productoRepository.preload({
       id:id,
       ...updateProductoDto 
     });
      if(!producto) {
        throw new NotFoundException(`Producto con id ${id} no encontrado`);
      }
      return await this.productoRepository.save(producto);
   } catch (error) {
     this.exception(error);
   }
  }

 async remove(id: string) {
    try {
      const producto = await this.findOne(id);
      if(!producto) {
        throw new NotFoundException(`Producto con id ${id} no encontrado`);
      }
       await this.productoRepository.remove(producto);
       return {message:`Producto con id ${id} eliminado correctamente`};
    } catch (error) {
       return this.exception(error);
    }
  }


  //Método para manejar errores
  private exception(error: any) {
    //23505 código de elemento duplicado
    if(error.code === '23505') {
      throw new BadRequestException(error.detail)
    }

    this.logger.error(error);
    throw new BadRequestException('Error inesperado, revisar logs del servidor');
  }
}
