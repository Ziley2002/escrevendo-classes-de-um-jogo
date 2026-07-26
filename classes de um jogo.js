
class Heroi {
 
  constructor(nome, idade, tipo) {
    this.nome = nome;
    this.idade = idade;
    this.tipo = tipo;
  }

  
  atacar() {
    let ataque = ""; 

    
    switch (this.tipo.toLowerCase()) {
      case "mago":
        ataque = "magia";
        break;
      case "guerreiro":
        ataque = "espada";
        break;
      case "monge":
        ataque = "artes marciais";
        break;
      case "ninja":
        ataque = "shuriken";
        break;
      default:
        ataque = "um ataque desconhecido";
    }

    
    console.log(`o ${this.tipo} atacou usando ${ataque}`);
  }
}


const heroi1 = new Heroi("Arthur", 30, "guerreiro");
const heroi2 = new Heroi("Merlin", 150, "mago");
const heroi3 = new Heroi("Aang", 112, "monge");
const heroi4 = new Heroi("Hanzo", 28, "ninja");


const grupoDeHerois = [heroi1, heroi2, heroi3, heroi4];

console.log("--- RESULTADO DOS ATAQUES ---");


for (let i = 0; i < grupoDeHerois.length; i++) {
  grupoDeHerois[i].atacar();
}