import { Body, Controller, Get, Post } from '@nestjs/common';
import { ProdutosService } from './produtos.service';
import { CreateProdutoDto } from './dto/create-produto.dto';

@Controller('produtos')
export class ProdutosController {
  constructor(private readonly produtosService: ProdutosService) {}


  @Post()
  create(@Body() Body: CreateProdutoDto){
    return this.produtosService.create(Body)
  }


  @Get()
  findAll(){
    return this.produtosService.findAll()
  }
}
