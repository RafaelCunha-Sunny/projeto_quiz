import connection from "../config/db.js";

//Função que lista todos os usuários.
export const listarUsuarios = async (req, res) => {
    try {
        const [rows] = await connection.query('SELECT id, nome, email, criado_em FROM usuarios');

        return res.status(200).json(rows);
    } catch (error) {
        console.error('Erro! Usuário não encontrado no banco de dados:', error);
        return res.status(500).json({erro: 'Erro interno no servidor ao buscar dados.'});
    }
};

//Função para criar novos usuários
export const criarUsuario = async (req, res) => {
    try {
        const { nome, email } = req.body;
        
        //Validação nome email
        if (!nome || !email) {
            return res.status(400).json({erro: 'Nome e email são obrigatórios!!'});
        }
        //VERIFICAÇÃO: Busca se o e-mail já existe no banco antes de tentar inserir
        const [usuarioExistente] = await connection.query('SELECT id FROM usuarios WHERE email = ?', [email]);
        //Se encontrou alguma linha, o usuário já existe!
        if (usuarioExistente.length > 0) {
            const idExistente = usuarioExistente[0].id;

        //Retorna o ID já existente com status 200 (OK) para o front-end deixar ele jogar
        return res.status(200).json({
            id: idExistente,
            nome,
            email,
            mensagem: 'Que legal, você já tem cadastro! Bem-vindo de volta...🎮'
        })    
        }

        //INSERT no Banco só irá rodar se não entrar o if
        const [result] = await connection.query('INSERT INTO usuarios (nome, email) VALUES (?, ?)', [nome, email]
        );

        //Retorna ID do user criado e dados dele.
        return res.status(201).json({
            id: result.insertId,
            nome,
            email,
            mensagem: 'Usuário cadastrado com sucesso!🎉'
        });

    } catch (error) {
        console.error('Erro ao inserir usuário no Banco, tente novamente.', error);
        //Tratamento para caso o e-mail já exista no banco (campo UNIQUE no db.)
        if (error.code === 'ER_DUP_ENTRY') {
            return res.status(400).json({erro: 'Email já cadastrado'});
        }

        return res.status(500).json({erro:'Erro interno nos servidor ao salvar os dados.'});
    }
};