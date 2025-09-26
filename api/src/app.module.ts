import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { typeOrmConfig } from '@infrastructure/config/typeOrm.config';
import { ProductoOrm } from '@infrastructure/persistence/producto.orm';

/* Repositorios  */

import { ProductosRepository } from '@domain/repositories/productos.repository';

/* IMPL */

import { ProductosImpl } from '@infrastructure/persistence/producto.impl';

/* CONTROLLERS */

import { ProductosController } from '@interfaces/controllers/productos.controllers';

/* CASOS DE USO  */
import { DeleteProductos } from '@application/casos-uso/productos/DeleteProducto';
import { GetProducto } from '@application/casos-uso/productos/GetProducto';
import { GetProductos } from '@application/casos-uso/productos/GetProductos';
import { PostCrearProducto } from '@application/casos-uso/productos/PostCrearProducto';
import { PutCrearProducto } from '@application/casos-uso/productos/PutProducto';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    TypeOrmModule.forRootAsync({
      useFactory: typeOrmConfig,
    }),
    TypeOrmModule.forFeature([ProductoOrm]),
  ],
  controllers: [ProductosController],
  providers: [
    {
      provide: 'ProductosRepository',
      useClass: ProductosImpl,
    },
    DeleteProductos,
    GetProducto,
    GetProductos,
    PostCrearProducto,
    PutCrearProducto,
  ],
})
export class AppModule {}
