import { Entity, PrimaryGeneratedColumn, Column, Unique, Check } from 'typeorm';

@Entity({ name: 'products' })
@Unique('uq_product_name', ['name']) // Asegura que el nombre del producto sea único
@Check('LENGTH(name) >= 3') // Asegura que el nombre tenga al menos 3 caracteres
@Check('"price" >= 0') // Asegura que el precio no sea negativo
@Check('"stock" >= 0') // Asegura que el stock no sea negativo
export class Product {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ length: 150, nullable: false })
  name: string;

  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: false })
  price: number;

  @Column({ default: 0, nullable: false })
  stock: number;
}
