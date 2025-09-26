import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm'
import { EstadosOrm } from './estado.orm';

@Entity('tbl_productos')
export class ProductoOrm {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  nombre: string;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  precio: number;

  @Column({ type: 'int', default: 0 })
  stock: number;

  @ManyToOne(() => EstadosOrm, (estado) => estado.productos)
  @JoinColumn({ name: 'id_estado' })
  estado: EstadosOrm;
}