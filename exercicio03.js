/* 3️.Sistema de conta bancária
Crie uma classe ContaBancaria
Atributos:
● titular
● saldo

Métodos:
● depositar(valor)
● sacar(valor)
● verSaldo()
Regras:
● não pode sacar mais do que tem. */

class ContaBancaria {
  constructor(titular, saldo) {
    this.titular = titular;
    this.saldo = saldo;
  }

  depositar(valor) {
    this.saldo += valor;
    console.log(`Depósito de R$${valor} realizado.`);
  }

  sacar(valor) {
    if (valor > this.saldo) {
      console.log("Saldo insuficiente!");
    } else {
      this.saldo -= valor;
      console.log(`Saque de R$${valor} realizado.`);
    }
  }

  verSaldo() {
    console.log(`Saldo atual: R$${this.saldo}`);
  }
}

const conta1 = new ContaBancaria("Thais", 1000);

conta1.verSaldo();
conta1.depositar(500);
conta1.sacar(200);
conta1.verSaldo();