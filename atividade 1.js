function calcularValorTotal(quantidade) {
    const precoUnitario = 12.50;
    const valorTotal = quantidade * precoUnitario;
    
    console.log(`Quantidade de cadernos: ${quantidade}`);
    console.log(`Preço unitário: R$ ${precoUnitario.toFixed(2)}`);
    console.log(`Valor total: R$ ${valorTotal.toFixed(2)}`);
}


// Teste (mude o número para testar)
calcularValorTotal(8);
