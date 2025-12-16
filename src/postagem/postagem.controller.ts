import { Body, Controller, Delete, Get, Param, Post, Put } from '@nestjs/common';
import { Postagem } from './postagem.entity';
import { PostagemService } from './postagem.service';

@Controller('/postagens')
export class PostagemController {

  constructor(private readonly postagemService: PostagemService) {}

  @Get()
  findAll(): Promise<Postagem[]> {
    return this.postagemService.findAll();
  }

  @Get('/:id')
  findById(@Param('id') id: number): Promise<Postagem> {
    return this.postagemService.findById(id);
  }

  @Get('/titulo/:titulo')
  findByTitulo(@Param('titulo') titulo: string): Promise<Postagem[]> {
    return this.postagemService.findByTitulo(titulo);
  }

  @Post()
  create(@Body() postagem: Postagem): Promise<Postagem> {
    return this.postagemService.create(postagem);
  }

  @Put()
  update(@Body() postagem: Postagem): Promise<Postagem> {
    return this.postagemService.update(postagem);
  }

  @Delete('/:id')
  delete(@Param('id') id: number): Promise<void> {
    return this.postagemService.delete(id);
  }
}
