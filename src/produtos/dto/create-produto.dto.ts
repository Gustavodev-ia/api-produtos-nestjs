import { IsEmpty, IsNotEmpty, IsNumber, IsString, IsUrl } from "class-validator"



export class CreateProdutoDto{

    @IsString()
    @IsNotEmpty()
    nome:string

    @IsString()
    @IsNotEmpty()
    descricao: string


    @IsNumber()
    preco:number


    @IsUrl()
    imagem:string

}