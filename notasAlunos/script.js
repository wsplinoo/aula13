let listaDeNotas = []

function processarDados(){
    let aprovados = 0
    let recuperacao = 0
    let somaNotas = 0

    for(let i=0; i<listaDeNotas.length; i++){
        if(listaDeNotas[i]>=7){
            aprovados++
        }else{
            recuperacao++
        }
        somaNotas+=listaDeNotas[i]
    }
    let mediaTurma = somaNotas/listaDeNotas.length

    let resultado = document.getElementById('resultado')
    resultado.innerText= `TOTAL DE NOTAS: ${listaDeNotas.length}.\n APROVADOS: ${aprovados}.\n RECUPERAÇÃO: ${recuperacao}.\n MÉDIA DA TURMA: ${mediaTurma.toFixed(2)}.`
}

function cadastrarNota(){
    let input = document.getElementById('notaInput')
    let nota = parseFloat(input.value);

    if(nota>=0 && nota<=10 && ! isNaN(nota)){
        listaDeNotas.push(nota)
        input.value=''

        processarDados()
    }else{
        alert('Digite uma nota válida de 0 a 10 ╰（‵□′）╯!!!!')
    }
}