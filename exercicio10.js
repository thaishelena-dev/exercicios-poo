/* 10. Desafio Final (mini sistema)
Crie um Sistema de Loja
Classe Produto
● nome
● preço

Classe Carrinho
Métodos:
● adicionarProduto(produto)
● mostrarCarrinho()
● calcularTotal()

Simulação:
Produto: Camisa - 50
Produto: Calça - 100

Total da compra: 150 */

class Produto {
    constructor(nome, preco) {
        this.nome = nome;
        this.preco = preco;
    }
}

class Carrinho {
    constructor() {
        this.produtos = [];  
    }

    adicionarProduto(produto) {
        this.produtos.push(produto);
    }

    mostrarCarrinho() {
        this.produtos.forEach(produto => {
            console.log(`Produto: ${produto.nome} - ${produto.preco}`);
        });
    }

    calcularTotal() {
        let total = 0;

        this.produtos.forEach(produto => {
            total += produto.preco;
        });

        console.log(`Total da compra: ${total}`);
    }
}

const p1 = new Produto("Camisa", 50);
const p2 = new Produto("Calça", 100);

const carrinho = new Carrinho();

carrinho.adicionarProduto(p1);
carrinho.adicionarProduto(p2);

carrinho.mostrarCarrinho();

carrinho.calcularTotal();