/* 2️. Classe com ação
Crie uma classe chamada Carro.
Atributos:
● marca
● modelo
● velocidade

Métodos:
● acelerar() → aumenta a velocidade em 10
● frear() → diminui a velocidade em 5
● mostrarVelocidade() → mostra a velocidade atual

Crie um objeto e teste os métodos. */

class Carro {
  constructor(marca, modelo, velocidade){
    this.marca = marca;
    this.modelo = modelo;
    this.velocidade = velocidade;
  }
apresentar(){
 console.log(`Carro da marca ${this.marca}, modelo ${this.modelo}, está a ${this.velocidade} km/h.`)
}

}

const carro1 = new Carro("Toyota", "Corolla", 120);

carro1.apresentar()