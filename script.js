function carregarDados() {
    fetch('dados.json')
        .then(Response => {
            return Response.json();
        })
        .then(dados => {
            document.getElementById('nome-completo').textContent = dados.nomeCompleto;
            
            document.getElementById('foto').src = dados.foto;

            
            const listaExperiencias = document.getElementById('lista-experiencias');

            dados.experiencias.forEach(experiencia => {
                const novoItem = document.createElement('li');

                novoItem.textContent = experiencia;

                listaExperiencias.appendChild(novoItem);
            })

            const listaConhecimentos = document.getElementById('lista-conhecimentos');

            dados.conhecimentos.forEach(conhecimento => {
                const novoItem = document.createElement('li');

                novoItem.textContent = conhecimento;

                listaConhecimentos.appendChild(novoItem);
            })

            const listaFormacao = document.getElementById('lista-formacoes');

            dados.formacao.forEach(formacaos => {
                const novoItem = document.createElement('li');

                novoItem.textContent = formacaos;

                listaFormacao.appendChild(novoItem);
            })
            const listaDadosPessoais = document.getElementById('lista-dadosPessoais');

            dados.dadospessoais.forEach(dado => {
                const novoItem = document.createElement('li');

                novoItem.textContent = dado;

                listaDadosPessoais.appendChild(novoItem);
            })

        })
        .catch(error => {
            console.error('Erro ao carregar o JSON: ', error);
        })
}

const botaoCarregar = document.getElementById('carregarDados');
const elemento = document.getElementById('meuElemento');

botaoCarregar.addEventListener('click', carregarDados);

botaoCarregar.addEventListener('click',function(){
    elemento.style.display = 'block';

});

