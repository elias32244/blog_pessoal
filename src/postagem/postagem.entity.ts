import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class Postagem {

  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  titulo: string;

  @Column()
  texto: string;
}
