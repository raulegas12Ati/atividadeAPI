// function deletarJogador(event) {
//   event.preventDefault()
//   const id = document.getElementById('id').value.trim()
//   if (!id) {
//     alert('Preencha o ID do jogador')
//     return
//   }
//   const dados = { id: id }
//   console.log(dados)
//   // Aqui você pode enviar o objeto para o backend
// }

// const formDeletarJogador = document.getElementById('formDeletarJogador')
// if (formDeletarJogador) {
//   formDeletarJogador.addEventListener('submit', deletarJogador)
// }
const menuToggle = document.querySelector('.menu-toggle')
const menu = document.querySelector('.menu')
const overlay = document.querySelector('.overlay')

menuToggle.addEventListener('click', () => {
  menu.classList.toggle('ativo')
  overlay.classList.toggle('ativo')
})

overlay.addEventListener('click', () => {
  menu.classList.remove('ativo')
  overlay.classList.remove('ativo')
})

document.querySelectorAll('.menu a').forEach(link => {
  link.addEventListener('click', () => {
    menu.classList.remove('ativo')
    overlay.classList.remove('ativo')
  })
})

async function carregarRankingJogadores() {
  const container = document.querySelector('.container')
  container.innerHTML = ''
  try {
    const resposta = await fetch('http://localhost:3333/jogadores')
    const jogadores = await resposta.json()
    jogadores.forEach((jogador, index) => {
      const divPosicao = document.createElement('div')
      divPosicao.className = 'posição'
      const spanNumero = document.createElement('span')
      spanNumero.className = 'numero-posicao'
      spanNumero.textContent = index + 1
      const spanNome = document.createElement('span')
      spanNome.className = 'nome-jogador'
      spanNome.textContent = jogador.nome
      const spanPontos = document.createElement('span')
      spanPontos.className = 'pontos'
      spanPontos.textContent = jogador.score
      const btnDelete = document.createElement('button')
      btnDelete.className = 'btn-delete'
      btnDelete.textContent = '🗑️'
      btnDelete.addEventListener('click', () => deletarJogador(jogador.id))
      divPosicao.appendChild(spanNumero)
      divPosicao.appendChild(spanNome)
      divPosicao.appendChild(spanPontos)
      divPosicao.appendChild(btnDelete)
      container.appendChild(divPosicao)
    })
  } catch (erro) {
    container.innerHTML = '<p>Erro ao carregar ranking.</p>'
  }
}

document.addEventListener('DOMContentLoaded', carregarRankingJogadores)

async function deletarJogador(id) {
  try {
    const resposta = await fetch(`http://localhost:3333/jogadores/${id}`, {
      method: 'DELETE'
    })
    const dados = await resposta.json()
    if (dados && dados.message) {
      alert(dados.message)
    }
    carregarRankingJogadores()
  } catch (erro) {
    console.error('erro ao deletar jogador', erro)
  }
}

