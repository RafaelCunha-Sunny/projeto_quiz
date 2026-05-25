import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function Ranking() {
    const navigate = useNavigate();
    const [jogadores, setJogadores] = useState([]);

    useEffect(() => {
        const buscarRanking = async () => {
            try {
                // Busca os Top 10 no seu Back-end
                const resposta = await axios.get('http://localhost:3000/ranking');
                setJogadores(resposta.data);
            } catch (erro) {
                console.error("Erro ao buscar o pódio no servidor:", erro);
            }
        };

        buscarRanking();
    }, []);

    const jogarNovamente = () => {
        // Volta para a tela de Login
        navigate('/'); 
    };

    return (
        <div className="container mt-5">
            {/* Formas Geométricas de Fundo */}
            <div className="forma circulo-magenta"></div>
            <div className="forma circulo-azul"></div>
            <div className="forma cruz-ciano"><i className="bi bi-plus-lg"></i></div>
            <div className="forma quadrado-amarelo"></div>
            <div className="forma triangulo-magenta"></div>
            <div className="forma cruz-ciano-2"><i className="bi bi-plus-lg"></i></div>

            <div className="row justify-content-center">
                <div className="col-md-8">
                    {/* Card com estilo Cyberpunk */}
                    <div className="card gamer-card text-light shadow-lg mt-4">
                        <div className="card-body p-5 text-center">
                            
                            <h2 className="mb-4 texto-neon fw-bold">
                                🏆 Hall da Fama
                            </h2>

                            <div className="table-responsive mb-4">
                                {/* Tabela com fundo transparente para pegar o efeito do vidro esfumaçado */}
                                <table className="table table-dark table-hover border-success" style={{ '--bs-table-bg': 'transparent' }}>
                                    <thead>
                                        <tr style={{ color: '#00ffff' }}>
                                            <th>Posição</th>
                                            <th>Jogador</th>
                                            <th>Acertos</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {jogadores.length === 0 ? (
                                            <tr>
                                                <td colSpan="3" className="text-secondary py-4">Carregando os mitos do jogo...</td>
                                            </tr>
                                        ) : (
                                            jogadores.map((jogador, index) => (
                                                <tr key={index} className="align-middle">
                                                    <td className="fw-bold fs-5">
                                                        {index === 0 && '🥇 '}
                                                        {index === 1 && '🥈 '}
                                                        {index === 2 && '🥉 '}
                                                        {index > 2 && `${index + 1}º `}
                                                    </td>
                                                    <td className="fw-semibold fs-5">{jogador.nome}</td>
                                                    <td className="texto-neon fw-bold fs-4">{jogador.acertos}</td>
                                                </tr>
                                            ))
                                        )}
                                    </tbody>
                                </table>
                            </div>

                            <button onClick={jogarNovamente} className="btn btn-gamer btn-lg fw-bold w-100">
                                <i className="bi bi-controller me-2"></i> Jogar Novamente
                            </button>

                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}