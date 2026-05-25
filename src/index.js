import express from 'express';
import mysql2 from 'mysql2';
import cors from 'cors';
import { criarUsuario, listarUsuarios } from './controller/usuarioController.js';
import { gerarQuiz } from './controller/quizController.js';
import { calcularResultado, listarRanking } from './controller/resultadoController.js';

const app = express();

app.use(cors());

//Middleware para o Express entender o envio do JSON no corpo da requisição.
app.use(express.json());


//Rotas para usuarios DB
app.get('/usuarios', listarUsuarios);
app.post('/usuarios', criarUsuario);
//Rota para novo jogo (QUIZ)
app.get('/quiz', gerarQuiz);
// Rota para o Resultado (Finalizar o Jogo)
app.post('/resultados', calcularResultado);
//Rota para Ranking dos 10 melhores!
app.get('/ranking', listarRanking);


const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
    console.log(`Testes no Bruno`);
    console.log(`👉 GET http://localhost:${PORT}/usuarios (Listar)`);
    console.log(`👉 POST http://localhost:${PORT}/usuarios (Cadastrar)`)
    console.log(`👉 Testanto o quiz facil no Bruno GET http://localhost:${PORT}/quiz?nivel=facil`)
    console.log(`👉 Testanto o quiz dificil no Bruno GET http://localhost:${PORT}/quiz?nivel=dificil`)
});
