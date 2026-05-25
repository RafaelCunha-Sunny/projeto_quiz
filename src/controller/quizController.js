import connection from "../config/db.js";

//Função gera o quiz baseado no nível escolhido pelo usuario
export const gerarQuiz = async (req, res) => {
    try {
        // Usa nível enviado na rota (ex: /quiz?nivel=dificil). Se não enviar, o padrão é 'facil'
        const nivelEscolhido = req.query.nivel || 'facil';
        // Busca 10 perguntas aleatórias do nível escolhido usando o ORDER BY RAND()
        const [perguntas] = await connection.query(
            'SELECT id, texto_pergunta, nivel FROM perguntas WHERE nivel = ? ORDER BY RAND() LIMIT 10', [nivelEscolhido]
        );

        if (perguntas.length === 0) {
            return res.status(404).json({ erro: 'Nenhuma pergunta encontrada para o nivel selecionado.'});
        }
        // Uso apenas os IDs das 10 perguntas sorteadas para buscar as alternativas delas de uma vez só
        const idsPerguntas = perguntas.map(p => p.id);
        // 2. Busca as alternativas que pertencem a essas 10 perguntas sorteadas
        // ATENÇÃO: Repare que NÃO buscamos a coluna 'is_correta' por segurança!
        const [alternativas] = await connection.query(
            'SELECT id, pergunta_id, texto_alternativa FROM alternativas WHERE pergunta_id IN (?)',
            [idsPerguntas]
        );
        // Juntando as alternativas dentro de cada pergunta correspondente
        const quizCompleto = perguntas.map(pergunta => {
            return {
                id: pergunta.id,
                texto_pergunta: pergunta.texto_pergunta,
                nivel: pergunta.nivel,
                // Filtra as alternativas que pertencem a esta pergunta específica
                alternativas: alternativas.filter(alt => alt.pergunta_id === pergunta.id)
            };
        });
        // Retornando o Quiz montado e embaralhado
        return res.status(200).json({
            quantidade: quizCompleto.length,
            nivel: nivelEscolhido,
            perguntas: quizCompleto
        });

    } catch (error) {
        console.error('Erro ao gerar Quiz!', error);
        return res.status(500).json({ erro: 'Erro interno ao gerar o Quiz'});
    }
};