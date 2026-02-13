import express from "express"
import cors from "cors"
import mysql from "mysql2"
import dotenv from "dotenv"
dotenv.config()

const app = express()
const port = 3333

app.use(cors())
app.use(express.json())
const { DB_HOST, DB_USER, DB_PASSWORD, DB_NAME } = process.env

const database = mysql.createPool({
  host: DB_HOST,
  user: DB_USER,
  password: DB_PASSWORD,
  database: DB_NAME,
  connectionLimit: 10
})

app.get('/', (request, response) => {
  response.json({ message: 'Olá mundo!' })
})

app.post('/jogadores', (request, response) => {
  const { nome, email, score } = request.body
  console.log(nome, email, score)

  if (!nome || !email || score === undefined || score === null || score === '') {
    response.status(400).json({ error: 'Dados incompletos' })
    return
  }

  const consultaInsert = `
    INSERT INTO jogadores (nome, email, score) 
    VALUES (?, ?, ?)
    `

  database.query(consultaInsert, [nome, email, score], (error) => {
    if (error) {
      if (error.code === 'ER_DUP_ENTRY') {
        response.status(409).json({ error: 'Email já cadastrado' })
        return
      }

      response.status(500).json({ error: 'erro ao inserir jogador' })
      return
    }

    response.status(201).json({ message: 'Jogador inserido com sucesso' })
  })
})

app.get('/jogadores', (request, response) => {
  const consultaSelect = `SELECT id, nome, email, score FROM jogadores ORDER BY score DESC`
  database.query(consultaSelect, (error, resultados) => {
    if (error) {
      response.status(500).json({ error: 'erro ao buscar jogadores' })
      return
    }
    response.status(200).json(resultados)
  })
})

app.delete('/jogadores/:id', (request, response) => {
  const { id } = request.params

  if (!id) {
    response.status(400).json({ error: 'ID não fornecido' })
    return
  }

  const consultaDelete = `
    DELETE FROM jogadores WHERE id = ?
  `

  database.query(consultaDelete, [id], (error, resultados) => {
    if (error) {
      response.status(500).json({ error: 'erro ao deletar jogador' })
      return
    }

    if (resultados.affectedRows === 0) {
      response.status(404).json({ error: 'Jogador não encontrado' })
      return
    }

    response.status(200).json({ message: 'Jogador deletado com sucesso' })
  })
})

app.listen(port, () => {
  console.log(`Servidor rodando na porta ${port}`)
})