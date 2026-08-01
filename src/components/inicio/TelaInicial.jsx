import Icone from "../common/Icone";

function TelaInicial({
  nomeAluno,
  onNomeChange,
  onIniciar,
  totalQuestoes,
}) {
  return (
    <main className="pagina pagina-inicial-clara">
      <div className="cartao tela-inicial tela-inicial-profissional">
        {/* DECORAÇÕES */}
        <div
          className="decoracao-pontos decoracao-pontos-superior"
          aria-hidden="true"
        />

        <div
          className="decoracao-pontos decoracao-pontos-lateral"
          aria-hidden="true"
        />

        <div className="ilustracao-canto" aria-hidden="true">
          <Icone
            nome="book"
            className="livro-canto-svg"
            size={92}
          />

          <span className="balao-canto">
            A
          </span>
        </div>

        {/* CABEÇALHO */}

        <header className="inicio-cabecalho-profissional">
          <div
            className="icone-educacao-principal"
            aria-hidden="true"
          >
            <Icone
              nome="graduation"
              className="icone-graduation-svg"
              size={56}
            />

            <Icone
              nome="book"
              className="icone-book-svg"
              size={48}
            />
          </div>

          <h1>ENGLISH TEST</h1>

          <p className="subtitulo-avaliacao">
            Avaliação de Inglês – Teacher
            Lohran Santos
          </p>

          <div
            className="traco-titulo"
            aria-hidden="true"
          />

          <p className="instrucao-inicial">
            Essa avaliação é importante para
            entendermos como está indo o seu
            aprendizado.
          </p>
        </header>

        {/* IDENTIFICAÇÃO */}

        <section className="identificacao-aluno-card">
          <div className="titulo-identificacao">
            <span
              className="icone-identificacao"
              aria-hidden="true"
            >
              <Icone
                nome="user"
                size={27}
              />
            </span>

            <strong>
              Informe o nome:
            </strong>
          </div>

          <input
            id="aluno"
            className="input-aluno-profissional"
            type="text"
            placeholder="Digite o seu nome"
            autoComplete="off"
            value={nomeAluno}
            onChange={(e) =>
              onNomeChange(
                e.target.value
              )
            }
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                onIniciar();
              }
            }}
          />
        </section>

        {/* RESUMO */}

        <section className="cards-resumo-inicial">
          <article className="resumo-inicial-card">
            <div
              className="icone-resumo"
              aria-hidden="true"
            >
              <Icone
                nome="list"
                size={31}
              />
            </div>

            <div className="conteudo-resumo">
              <strong>
                {totalQuestoes}
              </strong>

              <span>Questões</span>

              <small>
                Múltipla escolha
              </small>
            </div>
          </article>

          <article className="resumo-inicial-card">
            <div
              className="icone-resumo icone-nota"
              aria-hidden="true"
            >
              <Icone
                nome="award"
                size={31}
              />
            </div>

            <div className="conteudo-resumo">
              <span className="titulo-resumo-card">
                Nota máxima
              </span>

              <strong>10,0</strong>

              <small>
                Pontuação máxima
              </small>
            </div>
          </article>

          <article className="resumo-inicial-card">
            <div
              className="icone-resumo"
              aria-hidden="true"
            >
              <Icone
                nome="chart"
                size={31}
              />
            </div>

            <div className="conteudo-resumo">
              <strong>
                Iniciante
              </strong>

              <span>Nível</span>

              <small>
                Nível de dificuldade
              </small>
            </div>
          </article>
        </section>

        <button
          type="button"
          className="botao-iniciar botao-iniciar-profissional"
          onClick={onIniciar}
        >
          <span
            className="icone-iniciar"
            aria-hidden="true"
          >
            ▶
          </span>

          Iniciar avaliação
        </button>

        <section className="aviso-aprendizado">
          <div
            className="icone-aviso"
            aria-hidden="true"
          >
            <Icone
              nome="shield"
              size={25}
            />
          </div>

          <div className="texto-aviso">
            <strong>
              Fique calmo(a), faça com
              atenção e verifique a
              resposta antes de seguir.
            </strong>

            <span>
              Lembre-se: Você é capaz!
            </span>
          </div>

          <div
            className="ilustracao-aviso"
            aria-hidden="true"
          >
            <Icone
              nome="plant"
              size={40}
            />

            <Icone
              nome="books"
              size={62}
            />
          </div>
        </section>
      </div>
    </main>
  );
}

export default TelaInicial;