import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { ProductoOrm } from './producto.orm';

@Entity('tbl_estados')
export class EstadosOrm {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  nombre: string;

  @OneToMany(() => ProductoOrm, (producto) => producto.estado)
  productos: ProductoOrm[];
}
