/* 5️.Sistema de produtos
Crie uma classe Produto
Atributos:
● nome
● preço
● quantidade

Método:
● calcularTotal() → preço × quantidade

Depois mostre o total no console. */

class Produto {
  constructor(nome, preco, quantidade) {
    this.nome = nome;
    this.preco = preco;
    this.quantidade = quantidade;
  }

  calcularTotal() {
    return this.preco * this.quantidade;
  }
}

const produto1 = new Produto("Álbum do BTS", 350, 7);

const total = produto1.calcularTotal();

console.log(`Total: R$${total}`);