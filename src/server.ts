import express, { response, type Request, type Response } from 'express'
import { User } from './models/user' 

const app = express();
const PORT = 3000;

app.use(express.json());

const users: User[] = []
const user = new User ('italo', 'italo@gmail.com', '123')
const user1 = new User ('alan', 'alan@gmail.com', '1234')
const user2 = new User ('victor', 'victor@gmail.com', '12345')

users.push(user,user1,user2)

app.get('/', (Request: Request, Response: Response) => {

  Response.json({
    message:'Bem-vindo à API de Usuários',
    timestamp: new Date(),
    status: 'API funcionando!'
})
})

app.get('/users', (Request: Request, Response: Response) => {

  const dadosPublicos = users.map(user => new User(user.nome, user.email).getDadosPublicos())
  
  Response.json({
    message:`Lista de usuários (${dadosPublicos.length}):`,
    timestamp: new Date(),
    users: dadosPublicos,
    status: 'API funcionando!'
  })
})

app.listen(PORT, () => {
console.log(`Servidor rodando em http://localhost:${PORT}`)
console.log(`Health: http://localhost:${PORT}/
health`)
})
