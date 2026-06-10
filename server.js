import express from 'express'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const app = express()

// Servir arquivos estáticos da pasta dist
app.use(express.static(path.join(__dirname, 'dist')))

// Rota de teste (API)
app.get('/api/hello', (req, res) => {
  res.json({ message: 'Hello World!' })
})

// Servir index.html para todas as outras rotas (SPA)
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'dist', 'index.html'))
})

app.listen(3000, () => {
  console.log('Server rodando em http://localhost:3000')
})
