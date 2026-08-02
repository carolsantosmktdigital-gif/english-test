import Icone from "../common/Icone";
import Rodape from "../rodape/rodape";

function TelaResultado({
  nomeAluno,
  acertos,
  totalQuestoes,
  statusSalvamento,
  onIniciarRevisao,
  onNovaAvaliacao,
  onSalvarAvaliacao,
  onVoltarUltimaQuestao,
}) {
  // ======================================================
  // CÁLCULOS
  // ======================================================

  const erros = totalQuestoes - acertos;

  const percentual = Math.round(
    (acertos / totalQuestoes) * 100
  );

  const nota = (
    (acertos / totalQuestoes) * 10
  ).toFixed(1);

  const notaExibida = nota.replace(".", ",");

  const notaNumerica = Number(nota);

  // ======================================================
  // FEEDBACK DE ACORDO COM A NOTA
  // ======================================================

  let tituloFeedback = "";
  let textoFeedback = "";
  let classeFeedback = "";

  if (notaNumerica >= 7) {
    tituloFeedback = "Parabéns! Excelente resultado!";

    textoFeedback =
      "Você está pronto(a) para seguir para o próximo nível. Continue com essa dedicação e vamos avançar para novos desafios!";

    classeFeedback = "feedback-verde";
  } else if (notaNumerica >= 6) {
    tituloFeedback = "Parabéns!";

    textoFeedback =
      "Você está apto(a) para seguir para o próximo nível. Continue praticando e se dedicando para fortalecer o que aprendeu e conquistar resultados ainda melhores!";

    classeFeedback = "feedback-amarelo";
  } else {
    tituloFeedback = "Continue evoluindo!";

    textoFeedback =
      "Você está evoluindo! Vamos permanecer um pouco mais neste nível para reforçar alguns conteúdos e praticar mais. Com dedicação, seu próximo resultado será ainda melhor!";

    classeFeedback = "feedback-vermelho";
  }

  // ======================================================
  // RENDERIZAÇÃO
  // ======================================================

  return (
    <main className="pagina pagina-resultado-clara">
      <div className="cartao resultado resultado-profissional">

        {/* ==================================================
            DECORAÇÕES
        ================================================== */}

        <div
          className="resultado-pontos"
          aria-hidden="true"
        />

        <div
          className="resultado-ilustracao-esquerda"
          aria-hidden="true"
        >
          <Icone
            nome="plant"
            size={54}
          />

          <Icone
            nome="books"
            size={86}
          />
        </div>

        <div
          className="resultado-estrelas"
          aria-hidden="true"
        >
          <Icone
            nome="star"
            size={45}
          />

          <Icone
            nome="star"
            size={29}
          />
        </div>

        {/* ==================================================
            CABEÇALHO
        ================================================== */}

        <header className="resultado-cabecalho-profissional">

          <div
            className="resultado-icone-trofeu"
            aria-hidden="true"
          >
            <Icone
              nome="trophy"
              size={58}
            />
          </div>

          <h1>
            Resultado da Avaliação
          </h1>

          <p className="resultado-subtitulo">
            English Test - Avaliação de Inglês
          </p>

          <div className="resultado-aluno">

            <Icone
              nome="user"
              size={21}
            />

            <strong>
              Aluno: {nomeAluno}
            </strong>

          </div>

        </header>

        {/* ==================================================
            RESUMO PRINCIPAL
        ================================================== */}

        <section className="resultado-resumo-principal">

          {/* NOTA */}

          <div className="resultado-nota-coluna">

            <div
              className="resultado-nota-circular"
              style={{
                "--progresso-nota":
                  `${percentual * 3.6}deg`,
              }}
            >

              <div className="resultado-nota-miolo">

                <strong>
                  {notaExibida}
                </strong>

                <span>
                  de 10,0
                </span>

              </div>

            </div>

            <span className="resultado-legenda-nota">
              Sua nota
            </span>

          </div>

          <div className="resultado-divisor-vertical" />

          {/* ACERTOS E ERROS */}

          <div className="resultado-acertos-erros">

            <div className="resultado-estatistica resultado-acertos">

              <Icone
                nome="checkCircle"
                size={38}
              />

              <strong>
                {acertos}
              </strong>

              <span>
                Acertos
              </span>

            </div>

            <div className="resultado-estatistica resultado-erros">

              <Icone
                nome="xCircle"
                size={38}
              />

              <strong>
                {erros}
              </strong>

              <span>
                Erros
              </span>

            </div>

          </div>

          <div className="resultado-divisor-vertical" />

          {/* NÍVEL */}

          <div className="resultado-nivel-card">

            <div className="resultado-nivel-titulo">

              <span className="resultado-icone-nivel">

                <Icone
                  nome="chart"
                  size={28}
                />

              </span>

              <strong>
                Iniciante
              </strong>

            </div>

            <span>
              Nível de proficiência
            </span>

          </div>

        </section>

        {/* ==================================================
            DESEMPENHO
        ================================================== */}

        <section className="resultado-desempenho">

          <div className="resultado-desempenho-topo">

            <strong>
              Seu desempenho
            </strong>

            <span>
              {totalQuestoes} questões
            </span>

          </div>

          <div className="resultado-barra">

            <div
              className="resultado-barra-preenchida"
              style={{
                width: `${percentual}%`,
              }}
            />

          </div>

          <p>

            <strong>
              {percentual}%
            </strong>{" "}

            de aproveitamento

          </p>

        </section>

        {/* ==================================================
            CARDS DE FEEDBACK
        ================================================== */}

        <section className="resultado-cards-feedback">

          {/* FEEDBACK DA NOTA */}

          <article
            className={`resultado-feedback-positivo ${classeFeedback}`}
          >

            <div className="resultado-feedback-icone">

              <Icone
                nome="star"
                size={30}
              />

            </div>

            <div className="resultado-feedback-conteudo">

              <h2>
                {tituloFeedback}
              </h2>

              <p>
                {textoFeedback}
              </p>

            </div>

          </article>

          {/* REVISÃO */}

          <article className="resultado-revisao-card">

            <div className="resultado-revisao-conteudo">

              <h2>
                {erros > 0
                  ? "Revise as questões que você errou"
                  : "Excelente resultado!"}
              </h2>

              <p>
                {erros > 0
                  ? "Errar faz parte do processo de aprendizagem. Vamos revisar juntos as questões incorretas para entender os erros e evoluir na próxima avaliação?"
                  : "Uau! Você acertou todas as questões desta avaliação."}
              </p>

            </div>

            {erros > 0 && (

              <button
                type="button"
                className="resultado-botao-revisar"
                onClick={onIniciarRevisao}
              >

                <Icone
                  nome="book"
                  size={19}
                />

                Revisar questões incorretas

              </button>

            )}

          </article>

        </section>

        {/* ==================================================
            STATUS DO SALVAMENTO
        ================================================== */}

        <section className="status-banco resultado-status-banco">

          {statusSalvamento === "salvando" && (

            <p className="status-salvando">

              Aguarde, estamos salvando os resultados
              no histórico de{" "}

              <strong>
                {nomeAluno}
              </strong>.

            </p>

          )}

          {statusSalvamento === "erro" && (

            <div className="status-erro">

              <strong>
                Não foi possível salvar o resultado.
              </strong>

              <button
                type="button"
                onClick={onSalvarAvaliacao}
              >
                Tentar novamente
              </button>

            </div>

          )}

        </section>

        {/* ==================================================
            AÇÕES
        ================================================== */}

        <div className="resultado-acoes">

          {/* VOLTAR PARA A ÚLTIMA QUESTÃO */}

          <button
            type="button"
            className="resultado-botao-secundario"
            onClick={onVoltarUltimaQuestao}
          >

            <span
              className="icone-voltar-ultima"
              aria-hidden="true"
            >
              |◁
            </span>

            Voltar para a última questão

          </button>

          {/* REFAZER AVALIAÇÃO */}

          <button
            type="button"
            className="resultado-botao-primario"
            onClick={onNovaAvaliacao}
          >

            <Icone
              nome="refresh"
              size={20}
            />

            Refazer avaliação

          </button>

        </div>

      </div>
    </main>
  );
}

export default TelaResultado;