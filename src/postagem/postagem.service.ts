import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Like, Repository } from 'typeorm';
import { Postagem } from './postagem.entity';

@Injectable()
export class PostagemService {

  constructor(
    @InjectRepository(Postagem)
    private postagemRepository: Repository<Postagem>,
  ) {}

  findAll(): Promise<Postagem[]> {
    return this.postagemRepository.find();
  }

  async findById(id: number): Promise<Postagem> {
    const postagem = await this.postagemRepository.findOne({ where: { id } });
    if (!postagem) {
      throw new NotFoundException('Postagem não encontrada');
    }
    return postagem;
  }

  findByTitulo(titulo: string): Promise<Postagem[]> {
    return this.postagemRepository.find({
      where: { titulo: Like(`%${titulo}%`) },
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
