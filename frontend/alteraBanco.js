const formCriarJogador = document.getElementById('formCriarJogador')
if (formCriarJogador) {
    formCriarJogador.addEventListener('submit', criarJogador)
}

async function criarJogador(evento) {
    evento.preventDefault()
    const nome = document.getElementById('nome').value.trim()
    const email = document.getElementById('email').value.trim()
    const score = document.getElementById('score').value.trim()

    if (!nome || !email || !score) {
        alert('Preencha todos os campos')
        return
    }

    const jogador = {
        nome: nome,
        email: email,
        score: score
    }
    console.log(jogador)
    // Aqui você pode enviar o objeto para o backend
    const response = await fetch('http://localhost:3333/jogadores', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(jogador)
    }).then(response => response.json())

    const {message, error} = response

    if(error){
        alert(error)
        return
    }

    console.log(message)
}


async function deletarJogador(evento) {
    evento.preventDefault()
    const id = document.getElementById('id').value.trim()
    if (!id) {
        alert('Preencha o ID do jogador')
        return
    }
    const dados = { id: id }
    console.log(dados)
    // Aqui você pode enviar o objeto para o backend

    const response = await fetch(`http://localhost:3333/jogadores/${id}`, {
        method: 'DELETE'
    }).then(response => response.json())

    const {message, error} = response

    if(error){
        alert(error)
        return
    }

    console.log(message)
}

const formDeletarJogador = document.getElementById('formDeletarJogador')
if (formDeletarJogador) {
    formDeletarJogador.addEventListener('submit', deletarJogador)
}