import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProductosService } from './productos.service';
import { ProductosController } from './productos.controller';
import { Producto } from './entities/producto.entity';

// Importamos el módulo de TypeORM y registramos la entidad Producto

@Module({
  imports: [TypeOrmModule.forFeature([Producto])], //Registro de la entidad producto para que el servicio use el repositorio de TypeORM
  controllers: [ProductosController],
  providers: [ProductosService],
})
// Exportamos el módulo para que pueda ser importado y usado en otros módulos de la aplicación
export class ProductosModule {}
