const produtos = [
    {nome: "Carro", preco: 12000},
    {nome: "Residencia", preco: 300000},
    {nome: "Faculdade", preco:4500},
    {nome: "Corgi", preco:2000}
];

let maisCaro = produtos[0];

for (let i = 1; i < produtos.length; i++) {
    if (produtos[i].preco > maisCaro.preco) {
        maisCaro = produtos[i];
    }
}
console.log("produto mais caro:", maisCaro.nome);