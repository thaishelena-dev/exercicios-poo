/* 6️.Cadastro de alunos
Crie uma classe Aluno
Atributos:
● nome
● nota1
● nota2
Método:
● calcularMedia()

Se média >= 7 → "Aprovado"
Se média < 7 → "Reprovado" */

class Aluno{
    constructor(nome, nota1, nota2){
        this.nome=nome
        this.nota1=nota1
        this.nota2=nota2
    }
    CalcularMedia(){
        const media= (this.nota1 + this.nota2)/2;

        if ( media >= 7){
            console.log(`${this.nome} foi aprovado com a média de ${media}, parabéns!`)
        } else{
            console.log(`${this.nome} foi reprovado com a média de ${media}, sinto muito.`)
        }
    }
}

const aluno1= new Aluno ("Thais", 9, 6);

aluno1.CalcularMedia();