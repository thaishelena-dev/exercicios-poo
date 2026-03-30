/* 9️. Sistema de veículos (herança)
Classe Veiculo
Atributos:
● marca
● ano

Método:
● info()

Classes filhas:
Carro
● portas

Moto
● cilindradas

Crie objetos e mostre as informações. */

class Veiculo {
    constructor(marca, ano) {
        this.marca = marca;
        this.ano = ano;
    }

    info() {
        console.log(`Marca: ${this.marca}, Ano: ${this.ano}`);
    }
}

class Carro extends Veiculo {
    constructor(marca, ano, portas) {
        super(marca, ano); 
        this.portas = portas;
    }

    info() {
        console.log(`Carro - Marca: ${this.marca}, Ano: ${this.ano}, Portas: ${this.portas}`);
    }
}

class Moto extends Veiculo {
    constructor(marca, ano, cilindradas) {
        super(marca, ano);
        this.cilindradas = cilindradas;
    }

    info() {
        console.log(`Moto - Marca: ${this.marca}, Ano: ${this.ano}, Cilindradas: ${this.cilindradas}`);
    }
}

const carro1 = new Carro("Toyota", 2022, 4);
const moto1 = new Moto("Honda", 2021, 600);

carro1.info();
moto1.info();