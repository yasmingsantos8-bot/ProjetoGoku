// 1. CAPTURA DOS ELEMENTOS DO DOM
const form = document.getElementById('formulario-endereco');
const campoPersonagem = document.getElementById('campo-personagem');
const mensagemStatus = document.getElementById('mensagem-status');
const campoGenero = document.getElementById('campo-genero');
const campoKi = document.getElementById('campo-ki');
const campoMaxKi = document.getElementById('campo-maxki');
const campoRaca = document.getElementById('campo-raca');
const campoAfiliacao = document.getElementById('campo-afiliacao');
const imagemPersonagem = document.getElementById('imagem-personagem');


form.addEventListener('submit', async (evento) => {
  evento.preventDefault();
  mensagemStatus.textContent = '';
  mensagemStatus.className = 'mensagem';

 
  const nome = campoPersonagem.value.trim();

  if (nome === '') {
    exibirMensagem('Digite o nome de um personagem.', 'erro');
    limparCampos();
    return;
  }

  const url = `https://dragonball-api.com/api/characters?name=${encodeURIComponent(nome)}`;

  try {
    exibirMensagem('Consultando personagem...', 'carregando');

    const resposta = await fetch(url);

    if (!resposta.ok) {
      throw new Error('Erro na resposta da API');
    }

    const dados = await resposta.json();

    const listaPersonagens = Array.isArray(dados) ? dados : dados.items;

    if (!Array.isArray(listaPersonagens) || listaPersonagens.length === 0) {
      exibirMensagem('Personagem não encontrado.', 'erro');
      limparCampos();
      return;
    }


    const personagem = listaPersonagens[0];

    campoGenero.value = personagem.gender || 'Não informado';
    campoKi.value = personagem.ki || 'Não informado';
    campoMaxKi.value = personagem.maxKi || 'Não informado';
    campoRaca.value = personagem.race || 'Não informado';
    campoAfiliacao.value = personagem.affiliation || 'Não informado';

    
    imagemPersonagem.src = personagem.image;
    imagemPersonagem.alt = `Imagem de ${personagem.name}`;
    imagemPersonagem.style.display = 'block';

    mensagemStatus.textContent = '';
  } catch (erro) {
    console.error('Erro:', erro);
    exibirMensagem('Falha ao buscar personagem.', 'erro');
    limparCampos();
  }
});


function limparCampos() {
  campoGenero.value = '';
  campoKi.value = '';
  campoMaxKi.value = '';
  campoRaca.value = '';
  campoAfiliacao.value = '';
  imagemPersonagem.src = '';
  imagemPersonagem.style.display = 'none';
}


function exibirMensagem(texto, tipo) {
  mensagemStatus.textContent = texto;
  mensagemStatus.className = `mensagem ${tipo}`; 
}
