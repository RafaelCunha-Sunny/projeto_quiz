import connection from "../config/db.js";

export const calcularResultado = async (req, res) => {
    try {
        // Recebe do front (ou do Bruno em caso de testes) quem é o jogador, nivel, e um array com os IDs das alternativas que ele marcou
        // A nossa escuta secreta para inspecionar o pacote:
        //console.log("Dados que chegaram do Bruno:", req.body);
        const { usuario_id, questionario_id, alternativas_selecionadas } = req.body;
        
        // Validação de segurança 
        if (!usuario_id || !questionario_id || !alternativas_selecionadas || alternativas_selecionadas.length === 0) {
            return res.status(400).json({ erro: 'Faltam dados! Envie usuario_id, questionario_id e as alternativas_selecionadas.' });
        }

        //Busca no DB SOMENTE as alternativas que o jogador marcou
        const [respostas] = await connection.query(
            'SELECT id, is_correta FROM alternativas WHERE id IN (?)',
            [alternativas_selecionadas] // Aqui espero o array, tipo [3, 8, 12, 19...]
        );
        
        // Cálculo: O sistema vai rodar a lista e somar 1 ponto para cada 'is_correta' igual a 1 (Verdadeiro)
        let pontuacaoFinal = 0;
        respostas.forEach(resp => {
            if (resp.is_correta === 1) {
                pontuacaoFinal++; // Conta 1 acerto base
            }
        });

        // 👇 A NOSSA REGRA NOVA DE MULTIPLICADOR ENTRA AQUI 👇
        // Se a partida for no modo Hardcore (ID 2), a pontuação dobra!
        if (questionario_id == 2) {
            pontuacaoFinal = pontuacaoFinal * 2;
        }
        
        //Salva a vitória ou derrota na tabela de resultados.
        const [insertResult] = await connection.query(
            'INSERT INTO resultados (usuario_id, questionario_id, pontuacao) VALUES (?, ?, ?)',
            [usuario_id, questionario_id, pontuacaoFinal]
        );
        
        //Devolvendo o resultado para a tela do usuario.
        return res.status(201).json({
            mensagem: 'GG! Quiz finalizado e calculado com sucesso! 🎮',
            id_resultado: insertResult.insertId,
            acertos: pontuacaoFinal,
            total_respondido: alternativas_selecionadas.length
        });

    } catch (error) {
        console.error('Erro ao calcular resultado:', error);
        return res.status(500).json({ erro: `O QUIZ não conseguiu calcular o seu resultado.`});
    }
};

// Função para listar os Top 10 jogadores
export const listarRanking = async (req, res) => {
    try {
        const [ranking] = await connection.query(`
            SELECT u.nome, r.pontuacao as acertos 
            FROM resultados r 
            INNER JOIN usuarios u ON r.usuario_id = u.id 
            ORDER BY r.pontuacao DESC 
            LIMIT 10
        `);
        
        return res.status(200).json(ranking);

    } catch (error) {
        console.error('Erro ao buscar o ranking:', error);
        return res.status(500).json({ erro: 'O servidor não conseguiu montar o pódio.' });
    }
};