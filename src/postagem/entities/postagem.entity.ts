import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { Tema } from "../../tema/entities/tema.entity";

@Entity({ name: "tb_postagens" })
export class Postagem {

  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 255, nullable: false })
  titulo: string;

  @Column({ length: 1000, nullable: false })
  texto: string;

  @ManyToOne(() => Tema, (tema) => tema.postagens, {
    onDelete: "SET NULL"
  })
  tema: Tema;
}
