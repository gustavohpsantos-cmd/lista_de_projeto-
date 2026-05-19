
// atividade 4
const valorInicial = 1000
const taxaJurosSimples = 0.05


let valorTotalPagoFinal = 0, valorTotalJuroSPeriodo = 0 
let meses = Number(prompt("informe a quantidade de meses"))

valorTotalJuroSPeriodo = valorInicial * taxaJurosSimples * meses
valorTotalPagoFinal = valorInicial + valorInicial * taxaJurosSimples * meses

console.log("valor do juros no periodo:" + valorTotalJuroSPeriodo)
console.log("valor a ser pago com juros incluidos:" + valorTotalPagoFinal)