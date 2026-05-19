function calcularLucro(quantidade) {
    const precoCompra = 25.00;
    const precoVenda = 40.00;
    
    const lucroUnidade = precoVenda - precoCompra;
    const lucroTotal = lucroUnidade * quantidade;
    const totalArrecadado = precoVenda * quantidade;
    
    console.log(`Quantidade vendida: ${quantidade}`);
    console.log(`Lucro por unidade: R$ ${lucroUnidade.toFixed(2)}`);
    console.log(`Lucro total: R$ ${lucroTotal.toFixed(2)}`);
    console.log(`Total arrecadado: R$ ${totalArrecadado.toFixed(2)}`);
}

calcularLucro(15);
