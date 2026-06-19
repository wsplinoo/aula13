//crie um sistema aonde o usuário possa digitar o nome de um item e adicioná-lo a uma lista de compras. o programa deve armazenar esses itens em uma array. sempre que um item for adicionado, uma função deve ser chamada para listar todos os itens cadastrados até o momento.

let listaDeCompras = [];
function atualizarTela(){
    let resultado = document.getElementById("resultado")
    resultado.innerText = listaDeCompras.join(", ")
}
function adicionarItens(){
    let input = document.getElementById("itemInput")
    let nomeItem = input.value
    if(nomeItem != ""){
        listaDeCompras.push(nomeItem);
        input.value = "";
        input.focus()
    }
    atualizarTela()
}
function removerItem(){
    listaDeCompras.pop();
    atualizarTela();
}