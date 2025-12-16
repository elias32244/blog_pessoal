import { HttpException, HttpStatus, Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { ILike, Repository } from "typeorm";
import { Tema } from "../entities/tema.entity";

@Injectable()
export class TemaService {

  constructor(
    @InjectRepository(Tema)
    private readonly temaRepository: Repository<Tema>
  ) {}

  findAll(): Promise<Tema[]> {
    return this.temaRepository.find({
      relations: { postagens: true }
    });
  }

  async findById(id: number): Promise<Tema> {
    const tema = await this.temaRepository.findOne({
      where: { id },
      relations: { postagens: true },
    });

    if (!tema)
      throw new HttpException('Tema não encontrado!', HttpStatus.NOT_FOUND);

    return tema;
  }

  findByDescricao(descricao: string): Promise<Tema[]> {
    return this.temaRepository.find({
      where: { descricao: ILike(`%${descricao}%`) },
      relations: { postagens: true }
    });
  }

  create(tema: Tema): Promise<Tema> {
    return this.temaRepository.save(tema);
  }

  async update(tema: Tema): Promise<Tema> {
    await this.findById(tema.id);
    return this.temaRepository.save(tema);
  }

  async delete(id: number): Promise<void> {
    await this.findById(id);
    await this.temaRepository.delete(id);
  }
}
