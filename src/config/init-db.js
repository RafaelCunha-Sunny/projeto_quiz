import connection from './db.js'; // Repare o ./db.js porque está na mesma pasta

async function inicializarBanco() {
    try {
        console.log('⏳ Iniciando a criação do banco de dados e tabelas...');

        // 1. Cria o banco de dados se ele não existir e muda para ele
        await connection.query('CREATE DATABASE IF NOT EXISTS projeto_harve_quiz;');
        await connection.query('USE projeto_harve_quiz;');
        console.log('📊 Banco "projeto_harve_quiz" criado/selecionado.');

        // 2. Limpa as tabelas antigas (ordem reversa por causa das Foreign Keys)
        await connection.query('DROP TABLE IF EXISTS resultados;');
        await connection.query('DROP TABLE IF EXISTS alternativas;');
        await connection.query('DROP TABLE IF EXISTS perguntas;');
        await connection.query('DROP TABLE IF EXISTS questionarios;');
        await connection.query('DROP TABLE IF EXISTS usuarios;');
        console.log('🗑️ Tabelas antigas limpas.');

        //Tabela de usuários
        await connection.query(`
            CREATE TABLE usuarios (
                id INT AUTO_INCREMENT PRIMARY KEY,
                nome VARCHAR(255) NOT NULL,
                email VARCHAR(255) NOT NULL UNIQUE,
                criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            );
        `);

        //Tabela de questionários
        await connection.query(`
            CREATE TABLE questionarios (
                id INT AUTO_INCREMENT PRIMARY KEY,
                titulo VARCHAR(255) NOT NULL,
                descricao TEXT,
                criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            );
        `);

        //Tabela de perguntas
        await connection.query(`
            CREATE TABLE perguntas (
                id INT AUTO_INCREMENT PRIMARY KEY,
                questionario_id INT NOT NULL,
                texto_pergunta TEXT NOT NULL,
                nivel VARCHAR(20) NOT NULL DEFAULT 'facil',
                FOREIGN KEY (questionario_id) REFERENCES questionarios(id) ON DELETE CASCADE
            );
        `);

        //Tabela de alternativas
        await connection.query(`
            CREATE TABLE alternativas (
                id INT AUTO_INCREMENT PRIMARY KEY,
                pergunta_id INT NOT NULL,
                texto_alternativa TEXT NOT NULL,
                is_correta BOOLEAN NOT NULL DEFAULT FALSE,
                FOREIGN KEY (pergunta_id) REFERENCES perguntas(id) ON DELETE CASCADE
            );
        `);

        // Tabela de resultados
        await connection.query(`
            CREATE TABLE resultados (
                id INT AUTO_INCREMENT PRIMARY KEY,
                usuario_id INT NOT NULL,
                questionario_id INT NOT NULL,
                pontuacao INT NOT NULL DEFAULT 0,
                finalizado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE,
                FOREIGN KEY (questionario_id) REFERENCES questionarios(id) ON DELETE CASCADE
            );
        `);

        console.log('✅ Todas as 5 tabelas criadas com sucesso no seu MySQL local!');
        
    } catch (error) {
        console.error('❌ Erro ao criar o banco:', error);
    } finally {
        await connection.end();
        console.log('🚪 Conexão encerrada.');
    }
}

inicializarBanco();