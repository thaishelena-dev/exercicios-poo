/* 8️. Encapsulamento (atributo privado)
Crie uma classe Usuario
Atributos:
● nome
● #senha (privado)

Métodos:
● verificarSenha(senhaDigitada)

Se a senha estiver correta → "Acesso permitido" */

class Usuario{
    constructor(nome, senha){
        this.nome = nome;
        this.#senha=senha;
    }

    #senha;

    verificarSenha(senhaDigitada){
        if (senhaDigitada === this.#senha){
            console.log("Acesso Permitido")
        } else{
            console("Senha incorreta")
        }
    }
}

const user1 = new Usuario("Thais", "1234")

user1.verificarSenha("0000")