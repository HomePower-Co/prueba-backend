import { TypeOrmModuleOptions } from '@nestjs/typeorm';
import { ProductoOrm } from '@infrastructure/persistence/producto.orm';
import { EstadosOrm } from '@infrastructure/persistence/estado.orm';

export const typeOrmConfig = (): TypeOrmModuleOptions => ({
  type: 'postgres',
  host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT) || 5432,
  username: process.env.DB_USER || 'root',
  password: process.env.DB_PASS || '231231',
  database: process.env.DB_NAME || 'home_power_prueba',
  entities: [ProductoOrm, EstadosOrm],
  logging: process.env.DB_LOGGING === 'true',
  ssl: process.env.DB_SSL === 'true',
});
