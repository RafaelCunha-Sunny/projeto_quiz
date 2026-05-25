import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Quiz() {
    // As três memórias do nosso jogo
    const [perguntas, setPerguntas] = useState([]);
    const [perguntaAtual, setPerguntaAtual] = useState(0);
    const [respostasJogador, setRespostasJogador] = useState([]);
    const navigate = useNavigate();
    
    useEffect(() => {
        const buscarPerguntas = async () => {
            try {
                // Resgatamos a dificuldade
                const idDificuldadeEscolhida = localStorage.getItem('questionario_id');
                
                let nivelTexto = 'facil'; 

                // Se for o ID 2, puxa as perguntas casca grossa
                if (idDificuldadeEscolhida === '2') {
                    nivelTexto = 'dificil';
                }

                // Busca no Back-end com o nível correto
                const resposta = await axios.get(`http://localhost:3000/quiz?nivel=${nivelTexto}`);
                
                // Salva no estado do jogo
                setPerguntas(resposta.data.perguntas);
            } catch (erro) {
                console.error("Erro ao buscar as perguntas no DB:", erro); 
            }
        };

        buscarPerguntas();
    }, []);

    // O MOTOR DO JOGO: O que acontece quando o botão é clicado
    const lidarComResposta = (alternativaClicada) => {
        // Guarda o ID da alternativa que o usuario clicou na lista
        const novasRespostas = [...respostasJogador, alternativaClicada.id];
        setRespostasJogador(novasRespostas);

        const proximaPergunta = perguntaAtual + 1;

        // Se ainda tem pergunta, passa de fase.
        if (proximaPergunta < perguntas.length) {
            setPerguntaAtual(proximaPergunta);
        } else {
            // Fim do jogo! Coleta os dados para mandar para o Back-end
            console.log("Respostas que vão para o Juiz:", novasRespostas);

            // Resgata o ID do jogador e o Questionario ID que salvamos lá no Login!
            const usuarioId = localStorage.getItem('usuario_id');
            const questionarioId = localStorage.getItem('questionario_id') || 1; 

            // Criado o pacotão de dados exatamente como o resultadoController espera
            const dadosResultado = {
                usuario_id: usuarioId,
                questionario_id: questionarioId, // Agora manda a dificuldade real!
                alternativas_selecionadas: novasRespostas // O nosso array de IDs [3, 5, 11...]
            };

            // Envia os dados para o Back-end calcular e salvar no banco
            const enviarDados = async () => {
                try {
                    const respostaFinal = await axios.post('http://localhost:3000/resultados', dadosResultado);
                    
                    // Manda o jogador para a tela de Ranking!
                    navigate('/ranking');
                    
                } catch (erro) {
                    console.error("Erro ao enviar resultados para o servidor:", erro);
                    alert("Ops! O jogo terminou, mas não conseguimos salvar sua pontuação no servidor.");
                }
            };

            enviarDados();
        }
    };
      
    // 3. ESCUDO de carregamento
    if (perguntas.length === 0) {
        return (
            <div className="container mt-5 text-center">
                <h2 className="text-warning mt-5">Buscando perguntas na base secreta... 🕵️‍♂️</h2>
            </div>
        );
    }

    const pergunta = perguntas[perguntaAtual];

    // 4. O Rosto da Arena
    return (
        <div className="container mt-5">
            {/* Formas Geométricas de Fundo para manter o padrão visual */}
            <div className="forma circulo-magenta"></div>
            <div className="forma circulo-azul"></div>
            <div className="forma cruz-ciano"><i className="bi bi-plus-lg"></i></div>
            <div className="forma quadrado-amarelo"></div>
            <div className="forma triangulo-magenta"></div>
            <div className="forma cruz-ciano-2"><i className="bi bi-plus-lg"></i></div>

            <div className="row justify-content-center">
                <div className="col-md-8 col-lg-6">
                    {/* Card Gamer */}
                    <div className="card gamer-card text-light shadow-lg mt-4">
                        <div className="card-body p-5">
                            
                            {/* Cabeçalho da Pergunta */}
                            <div className="d-flex justify-content-between align-items-center mb-4">
                                <h5 className="text-secondary fw-bold mb-0">
                                    Pergunta {perguntaAtual + 1} de {perguntas.length}
                                </h5>
                                <span className="badge bg-transparent border border-info text-info fs-6">
                                    <i className="bi bi-joystick me-1"></i> Arena
                                </span>
                            </div>

                            {/* TEXTO DA PERGUNTA */}
                            <h3 className="mb-4 texto-neon fw-bold text-center">
                                {pergunta.texto_pergunta}
                            </h3>

                            {/* Lista de Alternativas */}
                            <div className="d-grid gap-3 mt-4">
                                {pergunta.alternativas.map((alternativa) => (
                                    <button 
                                        key={alternativa.id} 
                                        onClick={() => lidarComResposta(alternativa)} 
                                        className="btn btn-gamer py-3 fw-semibold fs-5 text-start px-4"
                                    >
                                        <i className="bi bi-caret-right-fill icone-neon me-2"></i> 
                                        {alternativa.texto_alternativa}
                                    </button>
                                ))}
                            </div>

                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}