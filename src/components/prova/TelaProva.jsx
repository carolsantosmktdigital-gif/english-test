import { indiceParaLetra } from "../../utils/indiceParaLetra";
import Rodape from "../rodape/rodape";

function TelaProva({
  nomeAluno,
  questao,
  questaoAtual,
  questoes,
  respostas,
  responder,
  questaoAnterior,
  proximaQuestao,
  finalizarProva,
}) {
  const primeiraQuestao = questaoAtual === 0;
  const ultimaQuestao = questaoAtual === questoes.length - 1;

  return (
    <main className="pagina">
      <div className="cartao prova">

        {/* ==================================================
            CABEÇALHO
        ================================================== */}

        <header className="topo-prova">

          <div className="informacoes-aluno">

            <p className="identificacao">
              ENGLISH TEST – Teacher Lohran Santos
            </p>

            <h2>
              👤 {nomeAluno}
            </h2>

          </div>

          <div className="contador-questao">
            Questão {questaoAtual + 1} de {questoes.length}
          </div>

        </header>

        {/* ==================================================
            BARRA DE PROGRESSO
        ================================================== */}

        <section className="barra-progresso">

          <div className="barra">

            <div
              className="barra-preenchida"
              style={{
                width: `${((questaoAtual + 1) / questoes.length) * 100}%`,
              }}
            />

          </div>

        </section>

        {/* ==================================================
            QUESTÃO
        ================================================== */}

        <section
          className={
            questao.imagem
              ? "questao questao-possui-imagem"
              : "questao questao-sem-imagem"
          }
        >

          {/* ==================================================
              ENUNCIADO
          ================================================== */}

          <div className="area-enunciado-prova">

            <h1 className="enunciado-prova">
              {questao.pergunta}
            </h1>

          </div>

          {questao.imagem ? (

            <div className="conteudo-prova conteudo-prova-com-imagem">

              <div className="area-alternativas-prova">

                <div className="alternativas">
                                    {questao.alternativas.map((alternativa, indice) => (
                    <button
                      key={indice}
                      type="button"
                      className={
                        respostas[questaoAtual] === indice
                          ? "selecionada"
                          : ""
                      }
                      onClick={() => responder(indice)}
                    >
                      <span>
                        {indiceParaLetra(indice)}
                      </span>

                      <div className="texto-alternativa">
                        {alternativa}
                      </div>
                    </button>
                  ))}

                </div>

              </div>

              <div className="area-imagem-prova">
                <img
                  src={questao.imagem}
                  alt={`Imagem da questão ${questao.id}`}
                />
              </div>

            </div>

          ) : (

            <div className="conteudo-prova conteudo-prova-sem-imagem">

              <div className="area-alternativas-prova">

                <div className="alternativas">

                  {questao.alternativas.map((alternativa, indice) => (
                    <button
                      key={indice}
                      type="button"
                      className={
                        respostas[questaoAtual] === indice
                          ? "selecionada"
                          : ""
                      }
                      onClick={() => responder(indice)}
                    >
                      <span>
                        {indiceParaLetra(indice)}
                      </span>

                      <div className="texto-alternativa">
                        {alternativa}
                      </div>
                    </button>
                  ))}

                </div>

              </div>

            </div>

          )}

          {/* ============================================
              NAVEGAÇÃO
          ============================================ */}

          <div className="navegacao-prova">

            <div className="navegacao-esquerda">

              {!primeiraQuestao && (
                <button
                  type="button"
                  className="botao-anterior"
                  onClick={questaoAnterior}
                >
                  ← Questão anterior
                </button>
              )}

            </div>

            <div className="navegacao-direita">

              {!ultimaQuestao ? (

                <button
                  type="button"
                  className="botao-proxima"
                  onClick={proximaQuestao}
                >
                  Próxima questão →
                </button>

              ) : (

                <button
                  type="button"
                  className="botao-finalizar"
                  onClick={finalizarProva}
                >
                  Finalizar avaliação
                </button>

              )}

            </div>

          </div>

        </section>

        <Rodape />

      </div>
    </main>
  );
}

export default TelaProva;