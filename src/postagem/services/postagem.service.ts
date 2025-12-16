import { HttpException, HttpStatus, Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { ILike, Repository } from "typeorm";
import { Postagem } from "../entities/postagem.entity";

@Injectable()
export class PostagemService {

  constructor(
    @InjectRepository(Postagem)
    private readonly postagemRepository: Repository<Postagem>
  ) {}

  findAll(): Promise<Postagem[]> {
    return this.postagemRepository.find({
      relations: { tema: true }
    });
  }

  async findById(id: number): Promise<Postagem> {
    const postagem = await this.postagemRepository.findOne({
      where: { id },
      relations: { tema: true }
    });

    if (!postagem)
      throw new HttpException('Postagem não encontrada!', HttpStatus.NOT_FOUND);

    return postagem;
  }

  findByTitulo(titulo: string): Promise<Postagem[]> {
    return this.postagemRepository.find({
      where: { titulo: ILike(`%${titulo}%`) },
      relations: { tema: true }
    });
  }

  create(postagem: Postagem): Promise<Postagem> {
    return this.postagemRepository.save(postagem);
  }

  async update(postagem: Postagem): Promise<Postagem> {
    await this.findById(postagem.id);
    return this.postagemRepository.save(postagem);
  }

  async delete(id: number): Promise<void> {
    await this.findById(id);
    await this.postagemRepository.delete(id);
  }
}
