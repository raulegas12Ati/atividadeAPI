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
      const divRanking = document.createElement('div')
      divRanking.className = 'rankingJogador'
      const divPosicao = document.createElement('div')
      divPosicao.className = 'posicao'
      divPosicao.textContent = index + 1
      const divDados = document.createElement('div')
      divDados.className = 'dadosJogador'
      divDados.innerHTML = `${jogador.nome} &nbsp;&nbsp;&nbsp; ${jogador.score} &nbsp; ID: ${jogador.id}`
      divRanking.appendChild(divPosicao)
      divRanking.appendChild(divDados)
      container.appendChild(divRanking)
    })
  } catch (erro) {
    container.innerHTML = '<p>Erro ao carregar ranking.</p>'
  }
}

document.addEventListener('DOMContentLoaded', carregarRankingJogadores)

