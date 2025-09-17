const form = document.getElementById('form-atividade');
const imgAprovado = '<img src="./imagens/aprovado.png" alt= "Emoji celebrando" />';
const imgReprovado = '<img src="./imagens/reprovado.png" alt= "Emoji decepcionado" />';
const atividade = [];
const notas = [];
const spanAprovado = '<span class= "Resuldado aprovado">aprovado</span>';
const spanReprovado = '<span class= "Resuldado reprovado">reprovado</span>';
const notaMinima = parseFloat(prompt("Digite a nota mínima"));

let linhas = ''; 

form.addEventListener('submit', function(e) {
    
    e.preventDefault();

    adicionaLinha();
    atualizaTabela();
    atualizaMediaFinal();
});

function adicionaLinha(){
    const inputNomeAtividade = document.getElementById('nome-atividade');
    const inputNotaAtividade = document.getElementById('nota-atividade');

if (atividade.includes(inputNomeAtividade.value)){
    alert(`a atividade: ${inputNomeAtividade} já foi inserida`);
} else{}
 atividade.push (inputNomeAtividade.value);
    notas.push (parseFloat(inputNotaAtividade.value));

    let linha = '<tr>';
    linha += `<td>${inputNomeAtividade.value}</td>`;
    linha += `<td>${inputNotaAtividade.value}</td>`;
    linha += `<td>${inputNotaAtividade.value >=notaMinima ? imgAprovado: imgReprovado }</td>`;
    linha += `<tr>`;

linhas+=linha;

    

    inputNomeAtividade.value = '';
    inputNotaAtividade.value = '';
}

function atualizaTabela(){
    const corpoTabela= document.querySelector('tbody');
        corpoTabela.innerHTML = linhas;
}

function atualizaMediaFinal(){
  const mediaFinal = calculaMediaFinal();

  document.getElementById('mediaFinalValor').innerHTML = mediaFinal.toFixed(2);
  document.getElementById('mediaFinalResultado').innerHTML = mediaFinal >=notaMinima ? spanAprovado : spanReprovado;

}

function calculaMediaFinal() {
      let somaDasNotas = 0;

    for(let i = 0; i < notas.length; i++){
        somaDasNotas += notas[i];
    }

return somaDasNotas / notas.length;
}