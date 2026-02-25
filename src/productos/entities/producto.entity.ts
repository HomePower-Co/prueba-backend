import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('productos') //Entre parentesis nombre de la tabla
export class Producto {
  @PrimaryGeneratedColumn('uuid')
  id:string;
  @Column('text',{unique:true})
  nombre:string
  @Column('decimal',{scale:2})
  precio:number
  @Column('integer',{default:0})
  stock:number
}
