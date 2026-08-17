//  questão 5
let cargos = ["Desenvolvedor", "DESIGNER", "programador", "ANALISTA", "desenvolvedor"];

let cargosTratador = cargos.map(element => {
return element.trim().toLowerCase().replace('desenvolvedor', 'programador')
})

console.log(cargosTratador)

// questão 6

let entrada = " Ana, Carlos, Mariana, João, Beatriz "

let entradaTratada = entrada.split(",").map((nome) => {
    return nome.trim().toUpperCase();
});

console.log(entradaTratada)