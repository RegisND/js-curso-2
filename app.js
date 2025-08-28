document.querySelector('h1').innerHTML = 'Hora do Desafio!'

function botaoConsole() {
    console.log('Clicou no botão!');
}

function chamarAlerta() {
    alert('Eu amo JS!');
}

function nomeCidade() {
    let cidade = prompt('Qual o nome da sua cidade?');
    alert(`Estive em ${cidade} e lembrei de você!`)`;`
}

function somar() {
    let valor1 = prompt('Digite o primeiro valor:');
    let valor2 = prompt('Digite o segundo valor:');
    let soma = parseFloat(valor1) + parseFloat(valor2);

    alert(`A soma entre ${valor1} e ${valor2} é igual a ${soma}`);
}