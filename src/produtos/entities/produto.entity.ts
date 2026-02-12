import { Column, Entity, PrimaryGeneratedColumn } from "typeorm"



@Entity()
export default class Produto{

    @PrimaryGeneratedColumn()
    id: number

    @Column()
    nome: string

    @Column('text')
    descricao: string

    @Column('decimal',{precision:10,scale:2})
    preco: number

    @Column()
    imagem: string

}