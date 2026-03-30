/* 1️.Criando sua primeira classe
Crie uma classe chamada Pessoa que tenha:
Atributos
● nome
● idade

Método
● apresentar() → mostra no console:
Olá, meu nome é João e tenho 20 anos. */

class Pessoa {
  constructor(nome, idade){
    this.nome = nome;
    this.idade = idade;
  }
apresentar(){
 console.log(`Olá, meu nome é ${this.nome} e tenho ${this.idade} anos.`)
}

}

const p1 = new Pessoa("Thais", 19);

p1.apresentar()
