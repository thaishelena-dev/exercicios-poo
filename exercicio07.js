/* 7️.Lista de objetos (array + POO)
Crie uma classe Livro
Atributos:
● titulo
● autor

Crie 3 livros e coloque dentro de um array.
Depois faça um for para mostrar:
Livro: Dom Casmurro - Autor: Machado de Assis */

class Livro {
    constructor(titulo, autor) {
        this.titulo = titulo;
        this.autor = autor;
    }
}

const livro1 = new Livro("Última Parada", "Casey McQuiston");
const livro2 = new Livro("Um Milhão de Finais Felizes", "Vitor Martins");
const livro3 = new Livro("Azul é a Cor Mais Quente", "Julie Maroh");

const livros = [livro1, livro2, livro3];

for (let i = 0; i < livros.length; i++) {
    console.log(`Livro: ${livros[i].titulo} - Autor: ${livros[i].autor}`);
}