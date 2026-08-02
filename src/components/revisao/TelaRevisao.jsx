import { indiceParaLetra } from "../../utils/indiceParaLetra";
import Icone from "../common/Icone";
import Rodape from "../rodape/rodape";

function TelaRevisao({
  nomeAluno,
  questoesErradas,
  erroAtual,
  onErroAnterior,
  onProximoErro,
}) {
  // ======================================================
  // QUESTÃO ATUAL DA REVISÃO
  // ======================================================

  const questao = questoesErradas[erroAtual];

  // Proteção caso não exista questão
  if (!questao) {
    return null;
  }

  const primeiraQuestao = erroAtual === 0;
  const ultimaQuestao =
    erroAtual === questoesErradas.length - 1;

  // ======================================================
  // DEFINE O ESTADO VISUAL DE CADA ALTERNATIVA
  // ======================================================

  function obterTipoAlternativa(indice) {
    const respostaAluno = questao.respostaAluno;
    const respostaCorreta = questao.correta;

    // Caso especial:
    // aluno marcou justamente a alternativa correta
    if (
      indice === respostaAluno &&
      indice === respostaCorreta
    ) {
      return "correta";
    }

    // Alternativa escolhida incorretamente pelo aluno
    if (indice === respostaAluno) {
      return "incorreta";
    }

    // Alternativa correta
    if (indice === respostaCorreta) {
      return "correta";
    }

    // Demais alternativas
    return "neutra";
  }

  // ======================================================
  // RENDERIZAÇÃO
  // ======================================================

  return (
    <main className="pagina pagina-revisao">
      <div className="cartao revisao revisao-profissional">

        {/* ==================================================
            CABEÇALHO
        ================================================== */}

        <header className="revisao-cabecalho">

          <div className="revisao-identificacao">

            <div
              className="revisao-icone-cabecalho"
              aria-hidden="true"
            >
              <Icone
                nome="book"
                size={30}
              />
            </div>

            <div>
              <p className="identificacao">
                REVISÃO DA AVALIAÇÃO
              </p>

              <h2>
                {nomeAluno}
              </h2>
            </div>

          </div>

          <div className="revisao-contador">
            <strong>
              {erroAtual + 1}
            </strong>

            <span>
              de {questoesErradas.length}
            </span>
          </div>

        </header>

        <div className="divisor" />

        {/* ==================================================
            CONTEÚDO DA QUESTÃO
        ================================================== */}

        <section
          className={
            questao.imagem
              ? "revisao-conteudo revisao-com-imagem"
              : "revisao-conteudo revisao-sem-imagem"
          }
        >

          {/* ==================================================
              INFORMAÇÕES SUPERIORES
          ================================================== */}

          <div className="revisao-info-superior">

            <span className="revisao-numero-questao">
              Questão {questao.id}
            </span>

            <span className="revisao-status-incorreta">
              <Icone
                nome="xCircle"
                size={19}
              />

              Resposta incorreta
            </span>

          </div>

          {/* ==================================================
              PERGUNTA
          ================================================== */}

          <h1 className="revisao-pergunta">
            {questao.pergunta}
          </h1>

          {/* ==================================================
              ÁREA PRINCIPAL
              
              COM IMAGEM:
              alternativas esquerda | imagem direita

              SEM IMAGEM:
              alternativas ocupam toda a largura
          ================================================== */}

          <div
            className={
              questao.imagem
                ? "revisao-area-principal revisao-area-com-imagem"
                : "revisao-area-principal revisao-area-sem-imagem"
            }
          >

            {/* ================================================
                TODAS AS ALTERNATIVAS
            ================================================ */}

            <div className="revisao-alternativas">

              {questao.alternativas.map(
                (alternativa, indice) => {

                  const tipo =
                    obterTipoAlternativa(indice);

                  const ehRespostaAluno =
                    indice === questao.respostaAluno;

                  const ehRespostaCorreta =
                    indice === questao.correta;

                  return (
                    <div
                      key={indice}
                      className={
                        `revisao-alternativa revisao-alternativa-${tipo}`
                      }
                    >

                      {/* LETRA */}

                      <div className="revisao-alternativa-letra">
                        {indiceParaLetra(indice)}
                      </div>

                      {/* TEXTO */}

                      <div className="revisao-alternativa-conteudo">

                        <span className="revisao-alternativa-texto">
                          {alternativa}
                        </span>

                        {/* RESPOSTA ERRADA DO ALUNO */}

                        {ehRespostaAluno &&
                          !ehRespostaCorreta && (
                            <span className="revisao-marcacao revisao-marcacao-erro">

                              <Icone
                                nome="xCircle"
                                size={17}
                              />

                              Sua resposta

                            </span>
                          )}

                        {/* RESPOSTA CORRETA */}

                        {ehRespostaCorreta && (
                          <span className="revisao-marcacao revisao-marcacao-correta">

                            <Icone
                              nome="checkCircle"
                              size={17}
                            />

                            Resposta correta

                          </span>
                        )}

                      </div>

                    </div>
                  );
                }
              )}

            </div>

            {/* ================================================
                IMAGEM
            ================================================ */}

            {questao.imagem && (

              <div className="revisao-area-imagem">

                <img
                  src={questao.imagem}
                  alt={`Imagem da questão ${questao.id}`}
                />

              </div>

            )}

          </div>

          {/* ==================================================
              NAVEGAÇÃO
          ================================================== */}

          <div className="navegacao-revisao">

            <div className="revisao-navegacao-esquerda">

              <button
                type="button"
                className="botao-voltar"
                onClick={onErroAnterior}
                disabled={primeiraQuestao}
              >
                ← Questão anterior
              </button>

            </div>

            <div className="revisao-navegacao-direita">

              <button
                type="button"
                className={
                  ultimaQuestao
                    ? "botao-concluir-revisao"
                    : "botao-proxima-revisao"
                }
                onClick={onProximoErro}
              >

                {ultimaQuestao
                  ? "Concluir revisão"
                  : "Próxima questão →"}

              </button>

            </div>

          </div>

        </section>

      </div>
    </main>
  );
}

export default TelaRevisao;