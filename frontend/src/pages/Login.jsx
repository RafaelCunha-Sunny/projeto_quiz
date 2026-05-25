import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";


export default function Login() {
    const navigate = useNavigate();
    
    // Front guarda as infos digitadas pelo usuario nas variaveis abaixo.
    const [nome, setNome] = useState('');
    const [email, setEmail] = useState('');
    const [mensagem, setMensagem] = useState('');
    //Seletor de dificuldade
    const [dificuldade, setDificuldade] = useState(1);

    // Função START
    const iniciarJogo = async (e) => {
        e.preventDefault(); // Para que a página não recarregue do zero.
        setMensagem('Conectando ao servidor...');

        try {
            // Axios envia dados ao node.
            const resposta = await axios.post('http://localhost:3000/usuarios', {
                nome: nome,
                email: email
            });
            
            // O Node cadastra e devolve o ID. Nós guardamos esse ID no navegador (localStorage)
            // para lembrar quem está jogando na hora de salvar a nota final!
            const idGerado = resposta.data.id || resposta.data.insertId || resposta.data.usuario_id;
            localStorage.setItem('usuario_id', idGerado);
            localStorage.setItem('nome_usuario', nome);
            //Guarda qual questionário/dificuldade o jogador escolheu
            localStorage.setItem('questionario_id', dificuldade);

            setMensagem('Jogador registrado com sucesso!! Prepare-se para o game...');
            setTimeout(() => {
                navigate('/quiz');
            }, 1000);
        } catch (erro) {
            console.error(erro);
            setMensagem('Erro de conexão, o backend está rodando na porta 3000?');
        }
    };

    return (
        <div className="container mt-5">

            {/* 2. Formas Geométricas Simulando a Imagem de Referência */}
            <div className="forma circulo-magenta"></div>
            <div className="forma circulo-azul"></div>
            <div className="forma cruz-ciano"><i className="bi bi-plus-lg"></i></div>
            <div className="forma quadrado-amarelo"></div>
            <div className="forma triangulo-magenta"></div>
            <div className="forma cruz-ciano-2"><i className="bi bi-plus-lg"></i></div>

            <div className="row justify-content-center">
                <div className="col-md-6 col-lg-5">
                    {/* 3. Card com o estilo Dark Glass e contorno Neon */}
                    <div className="card gamer-card text-light mt-5 shadow-lg">
                        <div className="card-body p-5 text-center">
                            
                            {/* 4. Título Principal estilizado com ícone Ciano e texto Magenta */}
                            <h2 className="mb-4 texto-neon fw-bold">
                                <i className="bi bi-controller icone-neon me-2"></i> Entrar no Lobby
                            </h2>

                            <form onSubmit={iniciarJogo}>
                                <div className="mb-4 text-start">
                                    <label className="form-label form-label-dark">Nome de jogador (NickName)</label>
                                    <input
                                        type="text"
                                        className="form-control gamer-input form-control-lg"
                                        placeholder="Ex: Rafael"
                                        value={nome}
                                        onChange={(e) => setNome(e.target.value)}
                                        required
                                    />
                                </div>

                                <div className="mb-5 text-start">
                                    <label className="form-label form-label-dark">E-mail</label>
                                    <input
                                        type="email"
                                        className="form-control gamer-input form-control-lg"
                                        placeholder="seu@email.com"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        required
                                    />
                                </div>

                                <div className="mb-5 text-start">
                                    <label className="form-label form-label-dark">Modo de Jogo</label>
                                    <select 
                                        className="form-select gamer-input form-control-lg"
                                        value={dificuldade}
                                        onChange={(e) => setDificuldade(e.target.value)}
                                    >
                                        <option value="1" style={{ color: 'black' }}>🟡 Normal (Normal)</option>
                                        <option value="2" style={{ color: 'black' }}>🔴 Hardcore (Difícil)</option>
                                    </select>
                                </div>

                                {/* 5. Botão Start com borda Neon Magenta e brilho no Hover */}
                                <button type="submit" className="btn btn-gamer btn-lg w-100 fw-bold text-white shadow">
                                    <i className="bi bi-play-circle-fill me-2"></i> START
                                </button>
                            </form>

                            {mensagem && (
                                <div className={`alert mt-4 border-0 shadow-sm fw-semibold ${mensagem.includes('❌') || mensagem.includes('Erro') ? 'bg-danger text-white' : 'bg-success text-white'}`}>
                                    {mensagem}
                                </div>
                            )}

                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}