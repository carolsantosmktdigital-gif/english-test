import { useState } from "react";
import { questoes } from "./questoes";
import "./App.css";

import TelaInicial from "./components/inicio/TelaInicial";
import TelaProva from "./components/prova/TelaProva";
import TelaResultado from "./components/resultado/TelaResultado";
import TelaRevisao from "./components/revisao/TelaRevisao";

import { indiceParaLetra } from "./utils/indiceParaLetra";


const API_URL =
  "https://script.google.com/macros/s/AKfycbwkCRN0hk5ceKfPeZZxg1FAolG_Sw3i9gXlm97xox9yAVhyLilr2wLUhZ2vlXyAngEv/exec";


function App() {

  // ======================================================
  // ESTADOS PRINCIPAIS
  // ======================================================

  const [nomeAluno, setNomeAluno] = useState("");

  const [provaIniciada, setProvaIniciada] =
    useState(false);

  const [provaFinalizada, setProvaFinalizada] =
    useState(false);

  const [questaoAtual, setQuestaoAtual] =
    useState(0);

  const [respostas, setRespostas] =
    useState([]);


  // ======================================================
  // ESTADOS DA REVISÃO
  // ======================================================

  const [revisando, setRevisando] =
    useState(false);

  const [erroAtual, setErroAtual] =
    useState(0);

  const [revisaoConcluida, setRevisaoConcluida] =
    useState(false);


  // ======================================================
  // ESTADOS DO SALVAMENTO
  // ======================================================

  const [statusSalvamento, setStatusSalvamento] =
    useState("aguardando");

  const [idAvaliacao, setIdAvaliacao] =
    useState("");


  // ======================================================
  // INICIAR PROVA
  // ======================================================

  function iniciarProva() {

    if (nomeAluno.trim() === "") {

      alert(
        "Digite o nome do aluno antes de iniciar a avaliação."
      );

      return;
    }

    setProvaIniciada(true);
  }


  // ======================================================
  // RESPONDER QUESTÃO
  // ======================================================

  function responder(indiceAlternativa) {

    const novasRespostas = [...respostas];

    novasRespostas[questaoAtual] =
      indiceAlternativa;

    setRespostas(novasRespostas);
  }


  // ======================================================
  // PRÓXIMA QUESTÃO
  // ======================================================

  function proximaQuestao() {

    if (
      respostas[questaoAtual] === undefined
    ) {

      alert(
        "Selecione uma resposta antes de continuar."
      );

      return;
    }

    if (
      questaoAtual <
      questoes.length - 1
    ) {

      setQuestaoAtual(
        questaoAtual + 1
      );
    }
  }


  // ======================================================
  // QUESTÃO ANTERIOR
  // ======================================================

  function questaoAnterior() {

    if (questaoAtual > 0) {

      setQuestaoAtual(
        questaoAtual - 1
      );
    }
  }


  // ======================================================
  // CALCULAR ACERTOS
  // ======================================================

  function calcularAcertos() {

    return questoes.reduce(
      (total, questao, indice) => {

        return respostas[indice] ===
          questao.correta
          ? total + 1
          : total;

      },
      0
    );
  }


  // ======================================================
  // SALVAR AVALIAÇÃO
  // ======================================================

  async function salvarAvaliacao() {

    setStatusSalvamento("salvando");

    const acertos =
      calcularAcertos();

    const erros =
      questoes.length - acertos;

    const nota = Number(
      (
        (acertos / questoes.length) *
        10
      ).toFixed(1)
    );


    const respostasParaBanco =
      questoes.map(
        (questao, indice) => {

          const respostaAluno =
            respostas[indice];

          const acertou =
            respostaAluno ===
            questao.correta;

          return {

            questao:
              questao.id,

            respostaAluno:
              indiceParaLetra(
                respostaAluno
              ),

            respostaCorreta:
              indiceParaLetra(
                questao.correta
              ),

            resultado:
              acertou
                ? "Correta"
                : "Errada",

            conteudo:
              questao.conteudo || "",

          };
        }
      );


    const dados = {

      idAvaliacao:
        idAvaliacao || "",

      aluno:
        nomeAluno.trim(),

      teste:
        "English Test",

      nivel:
        "Iniciante",

      nota,

      acertos,

      erros,

      respostas:
        respostasParaBanco,

    };


    try {

      const resposta =
        await fetch(
          API_URL,
          {
            method: "POST",

            headers: {
              "Content-Type":
                "text/plain;charset=utf-8",
            },

            body:
              JSON.stringify(dados),
          }
        );


      const texto =
        await resposta.text();


      let resultado;


      try {

        resultado =
          JSON.parse(texto);

      } catch {

        throw new Error(
          "A API retornou uma resposta inválida."
        );
      }


      if (!resultado.sucesso) {

        throw new Error(
          resultado.mensagem ||
          "Não foi possível salvar a avaliação."
        );
      }


      setIdAvaliacao(
        resultado.idAvaliacao || ""
      );

      setStatusSalvamento(
        "salvo"
      );

      return true;

    } catch (erro) {

      console.error(
        "Erro ao salvar avaliação:",
        erro
      );

      setStatusSalvamento(
        "erro"
      );

      return false;
    }
  }


  // ======================================================
  // FINALIZAR PROVA
  // ======================================================

  async function finalizarProva() {

    if (
      respostas[questaoAtual] ===
      undefined
    ) {

      alert(
        "Selecione uma resposta antes de finalizar."
      );

      return;
    }


    setProvaFinalizada(true);

    await salvarAvaliacao();
  }


  // ======================================================
  // OBTER QUESTÕES ERRADAS
  // ======================================================

  function obterQuestoesErradas() {

    return questoes
      .map(
        (questao, indice) => ({

          ...questao,

          indiceOriginal:
            indice,

          respostaAluno:
            respostas[indice],

        })
      )
      .filter(
        (questao) =>
          questao.respostaAluno !==
          questao.correta
      );
  }


  // ======================================================
  // INICIAR REVISÃO
  // ======================================================

  function iniciarRevisao() {

    setErroAtual(0);

    setRevisaoConcluida(false);

    setRevisando(true);
  }


  // ======================================================
  // PRÓXIMO ERRO
  // ======================================================

  function proximoErro() {

    const questoesErradas =
      obterQuestoesErradas();


    if (
      erroAtual <
      questoesErradas.length - 1
    ) {

      setErroAtual(
        erroAtual + 1
      );

    } else {

       voltarResultado();
    }
  }


  // ======================================================
  // ERRO ANTERIOR
  // ======================================================

  function erroAnterior() {

    if (erroAtual > 0) {

      setErroAtual(
        erroAtual - 1
      );
    }
  }


  // ======================================================
  // VOLTAR PARA RESULTADO
  // ======================================================

  function voltarResultado() {

    setRevisando(false);

    setRevisaoConcluida(false);

    setErroAtual(0);
  }


  // ======================================================
  // NOVA AVALIAÇÃO
  // ======================================================

  function novaAvaliacao() {

    setNomeAluno("");

    setProvaIniciada(false);

    setProvaFinalizada(false);

    setQuestaoAtual(0);

    setRespostas([]);

    setRevisando(false);

    setErroAtual(0);

    setRevisaoConcluida(false);

    setStatusSalvamento(
      "aguardando"
    );

    setIdAvaliacao("");
  }


  // ======================================================
  // VOLTAR PARA ÚLTIMA QUESTÃO
  // ======================================================

  function voltarParaUltimaQuestao() {

    setProvaFinalizada(false);

    setQuestaoAtual(
      questoes.length - 1
    );

    setRevisando(false);

    setRevisaoConcluida(false);
  }


  // ======================================================
  // REVISÃO CONCLUÍDA
  // ======================================================

  if (
    revisando &&
    revisaoConcluida
  ) {

    const questoesErradas =
      obterQuestoesErradas();

    return (

      <main className="pagina">

        <div className="cartao revisao">

          <header className="cabecalho-revisao">

            <p>
              ENGLISH TEST
            </p>

            <h1>
              Revisão concluída
            </h1>

            <span>
              {nomeAluno}
            </span>

          </header>


          <div className="divisor" />


          <section className="revisao-concluida">

            <div className="icone-concluido">
              ✓
            </div>

            <h2>
              Revisão finalizada!
            </h2>

            <p>
              Você revisou{" "}
              <strong>
                {questoesErradas.length}
              </strong>{" "}
              {questoesErradas.length === 1
                ? "questão incorreta"
                : "questões incorretas"}.
            </p>


            <div className="acoes-revisao-concluida">

       <button
  type="button"
  className="resultado-botao-secundario"
  onClick={voltarParaUltimaQuestao}
>
  <span className="icone-voltar-ultima" aria-hidden="true">
    ↩
  </span>

  <span>Voltar para a última questão</span>
</button>

              <button
                type="button"
                onClick={
                  voltarResultado
                }
              >
                Voltar ao resultado
              </button>

            </div>

          </section>

        </div>

      </main>
    );
  }


  // ======================================================
  // REVISÃO DAS QUESTÕES ERRADAS
  // ======================================================

  if (revisando) {

    const questoesErradas =
      obterQuestoesErradas();

    return (

      <TelaRevisao

        nomeAluno={
          nomeAluno
        }

        questoesErradas={
          questoesErradas
        }

        erroAtual={
          erroAtual
        }

        onErroAnterior={
          erroAnterior
        }

        onProximoErro={
          proximoErro
        }

      />

    );
  }


  // ======================================================
// RESULTADO
// ======================================================

if (provaFinalizada) {

  return (

    <TelaResultado

      nomeAluno={
        nomeAluno
      }

      acertos={
        calcularAcertos()
      }

      totalQuestoes={
        questoes.length
      }

      statusSalvamento={
        statusSalvamento
      }

      onIniciarRevisao={
        iniciarRevisao
      }

      onNovaAvaliacao={
        novaAvaliacao
      }

      onSalvarAvaliacao={
        salvarAvaliacao
      }

      onVoltarUltimaQuestao={
        voltarParaUltimaQuestao
      }

    />

  );
}

  // ======================================================
  // PROVA
  // ======================================================

  if (provaIniciada) {

    const questao =
      questoes[questaoAtual];

    return (

      <TelaProva

        nomeAluno={
          nomeAluno
        }

        questao={
          questao
        }

        questaoAtual={
          questaoAtual
        }

        questoes={
          questoes
        }

        respostas={
          respostas
        }

        responder={
          responder
        }

        questaoAnterior={
          questaoAnterior
        }

        proximaQuestao={
          proximaQuestao
        }

        finalizarProva={
          finalizarProva
        }

      />

    );
  }


  // ======================================================
  // TELA INICIAL
  // ======================================================

  return (

    <TelaInicial

      nomeAluno={
        nomeAluno
      }

      onNomeChange={
        setNomeAluno
      }

      onIniciar={
        iniciarProva
      }

      totalQuestoes={
        questoes.length
      }

    />

  );
}


export default App;