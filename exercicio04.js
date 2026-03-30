/* 4️.Classe Animal (polimorfismo simples)
Crie uma classe Animal
Atributos:
● nome
Método:
● falar()
Depois crie duas classes que herdam de Animal:
Cachorro: falar() → "Au Au"
Gato: falar() → "Miau"

Crie objetos e teste. */

class Animal {
  constructor(nome){
    this.nome = nome;
  }
}

class Cachorro extends Animal {
  falar(){
    console.log("Au au")
  }
}

class Gato extends Animal {
    falar(){
    console.log("Miau")
  }
}

const pet = new Cachorro("Seungmin");

pet.falar()