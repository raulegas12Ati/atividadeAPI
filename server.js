import express from "express"
import cors from "cors"

const app = express()
const port = 3000

app.use(cors())

app.get('/', (request, response) => {
  response.json({ message: 'Olá mundo!' })
})

app.listen(port, () => {
  console.log(`Servidor rodando na porta ${port}`)
})
//--env-file=.env