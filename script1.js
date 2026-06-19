let nomeProdutos = []
let valorProdutos = []
let soma = 0
let valorTotal = 0
let tabela = document.getElementById("tabela")
let erro = document.getElementById("erro")

function relação(){
    let nomeImput = document.getElementById("inputNome")
    let nome = nomeImput.value
    let valorImput = document.getElementById("inputNum")
    let valor = Number(valorImput.value)

    if(nome!="" & valor!=NaN){
    nomeProdutos.push(nome)
    valorProdutos.push(valor)
    soma += valor
if(soma>=200){
    valorTotal = soma-(soma*0.1)
}
else{
    valorTotal = soma
}
    tabela.innerText = (`Produtos: ${nomeProdutos.join(", ")} \n Valores: R$${valorProdutos.join(", R$")} \n Valor Total: R$${valorTotal}`)
    valorImput.value = ""
    nomeImput.value = ""
    }
    else{
        erro.innerText = ("Não deixe espaços vazios!!!")
    }
}