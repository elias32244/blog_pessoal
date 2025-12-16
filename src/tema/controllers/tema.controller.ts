import { Body, Controller, Delete, Get, Param, Post, Put } from "@nestjs/common";
import { TemaService } from "../services/tema.service";
import { Tema } from "../entities/tema.entity";

@Controller('/tema')
export class TemaController {

  constructor(private readonly temaService: TemaService) {}

  @Get()
  findAll(): Promise<Tema[]> {
    return this.temaService.findAll();
  }

  @Get(':id')
  findById(@Param('id') id: number): Promise<Tema> {
    return this.temaService.findById(id);
  }

  @Get('/descricao/:descricao')
  findByDescricao(@Param('descricao') descricao: string): Promise<Tema[]> {
    return this.temaService.findByDescricao(descricao);
  }

  @Post()
  create(@Body() tema: Tema): Promise<Tema> {
    return this.temaService.create(tema);
  }

  @Put()
  update(@Body() tema: Tema): Promise<Tema> {
    return this.temaService.update(tema);
  }

  @Delete(':id')
  delete(@Param('id') id: number): Promise<void> {
    return this.temaService.delete(id);
  }
}
