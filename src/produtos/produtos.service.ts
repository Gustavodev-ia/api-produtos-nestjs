import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import Produto from './entities/produto.entity';
import { Repository } from 'typeorm';
import { CreateProdutoDto } from './dto/create-produto.dto';

@Injectable()
export class ProdutosService {
    constructor(
        @InjectRepository(Produto)
        private repo: Repository<Produto>
    ){}

    async create(data: CreateProdutoDto){
        const produto = this.repo.create(data)
        return this.repo.save(produto)
    }


    findAll(){
        return this.repo.find()
    }
}
