const express = require ('express')
const conn = require('./config/db')
const usuarioRoutes = require('./routes/usuarioRoutes')
const app = express()
const PORT = 3000

conn() //Banco de dados
app.use(express.json()) //Interpretação de JSON


app.use("/usuarios", usuarioRoutes) // Middleware de rota

app.listen(PORT, () => {
    console.log(`Servidor rodando em http:localhost:${PORT}`)
})