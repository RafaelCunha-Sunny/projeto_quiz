import connection from './db.js';

async function popularBanco() {
    try {
        console.log('🎮 Iniciando o carregamento do Universo Gamer no banco...');

        //Cria o Questionário Base
        const [quizResult] = await connection.query(
            'INSERT INTO questionarios (titulo, descricao) VALUES (?, ?)',
            ['Mega Quiz Gamer', 'Teste seus conhecimentos do nível Noob ao nível Hardcore!']
        );
        const quizId = quizResult.insertId;
        console.log(`✅ Questionário Gamer criado com o ID: ${quizId}`);

        //O Arsenal de Perguntas (10 Fáceis e 10 Difíceis)
        const perguntas = [
            // --- NÍVEL FÁCIL ---
            {
                texto: 'Qual é o nome do encanador mais famoso do mundo dos games?',
                nivel: 'facil',
                alternativas: [
                    { texto: 'Luigi', correta: false },
                    { texto: 'Sonic', correta: false },
                    { texto: 'Mario', correta: true },
                    { texto: 'Wario', correta: false }
                ]
            },
            {
                texto: 'Em Minecraft, qual material é usado para criar o primeiro portal para o Nether?',
                nivel: 'facil',
                alternativas: [
                    { texto: 'Diamante', correta: false },
                    { texto: 'Obsidiana', correta: true },
                    { texto: 'Pedra-luz', correta: false },
                    { texto: 'Ferro', correta: false }
                ]
            },
            {
                texto: 'Qual franquia de jogos apresenta o mapa chamado "Summoner’s Rift"?',
                nivel: 'facil',
                alternativas: [
                    { texto: 'Dota 2', correta: false },
                    { texto: 'World of Warcraft', correta: false },
                    { texto: 'League of Legends', correta: true },
                    { texto: 'Overwatch', correta: false }
                ]
            },
            {
                texto: 'O que a sigla "GTA" significa?',
                nivel: 'facil',
                alternativas: [
                    { texto: 'Global Tactical Action', correta: false },
                    { texto: 'Grand Theft Auto', correta: true },
                    { texto: 'Great Turbo Auto', correta: false },
                    { texto: 'Grand Total Action', correta: false }
                ]
            },
            {
                texto: 'Em qual jogo os jogadores saltam de um ônibus de batalha voador?',
                nivel: 'facil',
                alternativas: [
                    { texto: 'PUBG', correta: false },
                    { texto: 'Apex Legends', correta: false },
                    { texto: 'Fortnite', correta: true },
                    { texto: 'Call of Duty: Warzone', correta: false }
                ]
            },
            {
                texto: 'Qual empresa desenvolveu a franquia The Last of Us?',
                nivel: 'facil',
                alternativas: [
                    { texto: 'Naughty Dog', correta: true },
                    { texto: 'Rockstar Games', correta: false },
                    { texto: 'Ubisoft', correta: false },
                    { texto: 'Bethesda', correta: false }
                ]
            },
            {
                texto: 'Qual é a principal arma de Kratos em God of War (2018)?',
                nivel: 'facil',
                alternativas: [
                    { texto: 'Lâminas do Caos', correta: false },
                    { texto: 'Machado Leviatã', correta: true },
                    { texto: 'Espada do Olimpo', correta: false },
                    { texto: 'Lança de Esparta', correta: false }
                ]
            },
            {
                texto: 'No CS:GO (Counter-Strike), qual a famosa arma de precisão que mata com um tiro no peito?',
                nivel: 'facil',
                alternativas: [
                    { texto: 'AK-47', correta: false },
                    { texto: 'M4A4', correta: false },
                    { texto: 'AWP', correta: true },
                    { texto: 'Desert Eagle', correta: false }
                ]
            },
            {
                texto: 'Qual é o nome da princesa que deve ser salva na maioria dos jogos The Legend of Zelda?',
                nivel: 'facil',
                alternativas: [
                    { texto: 'Peach', correta: false },
                    { texto: 'Zelda', correta: true },
                    { texto: 'Samus', correta: false },
                    { texto: 'Rosalina', correta: false }
                ]
            },
            {
                texto: 'O console PlayStation foi originalmente criado em parceria com qual outra empresa (que acabou dando errado)?',
                nivel: 'facil',
                alternativas: [
                    { texto: 'Sega', correta: false },
                    { texto: 'Microsoft', correta: false },
                    { texto: 'Nintendo', correta: true },
                    { texto: 'Atari', correta: false }
                ]
            },

            // --- NÍVEL DIFÍCIL ---
            {
                texto: 'Qual foi o primeiro videogame a ser jogado no espaço?',
                nivel: 'dificil',
                alternativas: [
                    { texto: 'Tetris', correta: true },
                    { texto: 'Pac-Man', correta: false },
                    { texto: 'Space Invaders', correta: false },
                    { texto: 'Pong', correta: false }
                ]
            },
            {
                texto: 'Em Hollow Knight, como se chama o local principal onde a história se desenrola?',
                nivel: 'dificil',
                alternativas: [
                    { texto: 'Deepnest', correta: false },
                    { texto: 'Hallownest', correta: true },
                    { texto: 'Dirtmouth', correta: false },
                    { texto: 'City of Tears', correta: false }
                ]
            },
            {
                texto: 'Qual é o código Konami original?',
                nivel: 'dificil',
                alternativas: [
                    { texto: 'Cima, Baixo, Esquerda, Direita, A, B, Start', correta: false },
                    { texto: 'Cima, Cima, Baixo, Baixo, Esquerda, Direita, Esquerda, Direita, B, A, Start', correta: true },
                    { texto: 'A, B, A, B, Cima, Cima, Baixo, Baixo, Start', correta: false },
                    { texto: 'Esquerda, Direita, L1, R1, Cima, Baixo, A, B', correta: false }
                ]
            },
            {
                texto: 'Qual o nome do protagonista silencioso de Half-Life?',
                nivel: 'dificil',
                alternativas: [
                    { texto: 'G-Man', correta: false },
                    { texto: 'Alyx Vance', correta: false },
                    { texto: 'Gordon Freeman', correta: true },
                    { texto: 'Isaac Clarke', correta: false }
                ]
            },
            {
                texto: 'No jogo Bloodborne, qual estatística você deve aumentar para melhorar o dano de armas de fogo e certas armas de truque?',
                nivel: 'dificil',
                alternativas: [
                    { texto: 'Força (Strength)', correta: false },
                    { texto: 'Arcano (Arcane)', correta: false },
                    { texto: 'Matiz de Sangue (Bloodtinge)', correta: true },
                    { texto: 'Perícia (Skill)', correta: false }
                ]
            },
            {
                texto: 'Quem é o compositor responsável pela trilha sonora lendária de Super Mario Bros. e The Legend of Zelda?',
                nivel: 'dificil',
                alternativas: [
                    { texto: 'Nobuo Uematsu', correta: false },
                    { texto: 'Koji Kondo', correta: true },
                    { texto: 'Akira Yamaoka', correta: false },
                    { texto: 'Yasunori Mitsuda', correta: false }
                ]
            },
            {
                texto: 'No universo de Resident Evil, qual o nome verdadeiro do vilão "Nemesis"?',
                nivel: 'dificil',
                alternativas: [
                    { texto: 'Tyrant T-103', correta: false },
                    { texto: 'William Birkin', correta: false },
                    { texto: 'Albert Wesker', correta: false },
                    { texto: 'Pursuer (Nemesis-T Type)', correta: true }
                ]
            },
            {
                texto: 'Em Red Dead Redemption 2, qual o nome do cavalo veterano de Dutch van der Linde?',
                nivel: 'dificil',
                alternativas: [
                    { texto: 'The Count', correta: true },
                    { texto: 'Boadicea', correta: false },
                    { texto: 'Silver Dollar', correta: false },
                    { texto: 'Baylock', correta: false }
                ]
            },
            {
                texto: 'Qual jogo detém o recorde de desenvolvimento mais longo (15 anos) antes de ser lançado?',
                nivel: 'dificil',
                alternativas: [
                    { texto: 'Final Fantasy XV', correta: false },
                    { texto: 'Cyberpunk 2077', correta: false },
                    { texto: 'Duke Nukem Forever', correta: true },
                    { texto: 'Shenmue III', correta: false }
                ]
            },
            {
                texto: 'Qual foi o primeiro jogo a apresentar o sistema de "Save" (salvar progresso) utilizando bateria no cartucho?',
                nivel: 'dificil',
                alternativas: [
                    { texto: 'Super Mario Bros. 3', correta: false },
                    { texto: 'The Legend of Zelda (1986)', correta: true },
                    { texto: 'Metroid', correta: false },
                    { texto: 'Final Fantasy', correta: false }
                ]
            }
        ];

        console.log('⏳ Inserindo as perguntas e mapeando os níveis...');
        
        for (const p of perguntas) {
            const [perguntaResult] = await connection.query(
                'INSERT INTO perguntas (questionario_id, texto_pergunta, nivel) VALUES (?, ?, ?)',
                [quizId, p.texto, p.nivel] 
            );
            const perguntaId = perguntaResult.insertId;

            for (const alt of p.alternativas) {
                await connection.query(
                    'INSERT INTO alternativas (pergunta_id, texto_alternativa, is_correta) VALUES (?, ?, ?)',
                    [perguntaId, alt.texto, alt.correta]
                );
            }
        }

        console.log('🚀 DATABASE GAMER PRONTA! O Mestre dos Magos aprova.');

    } catch (error) {
        console.error('❌ Deu tela azul no banco:', error);
    } finally {
        await connection.end(); 
    }
}

popularBanco();