const formulario = document.getElementById("form-animus");
const caixaResultado = document.getElementById("mensagem-resultado");

const TOTAL_MEMORIAS = 12;


function validarDadosAnimus(nome, epoca, memoriasTexto, horasTexto) {
  if (!nome || nome.trim().length < 2) {
    throw new Error("Informe o nome do Iniciado com pelo menos 2 caracteres.");
  }

  if (!epoca) {
    throw new Error("Selecione um período histórico para carregar a memória.");
  }

  if (memoriasTexto.trim() === "" || horasTexto.trim() === "") {
    throw new Error("Preencha todos os campos numéricos antes de sincronizar.");
  }

  const memorias = Number(memoriasTexto);
  const horas = Number(horasTexto);

  if (Number.isNaN(memorias) || Number.isNaN(horas)) {
    throw new Error("Os campos de memórias e horas devem conter apenas números válidos.");
  }

  if (!Number.isInteger(memorias) || memorias < 1 || memorias > TOTAL_MEMORIAS) {
    throw new Error(`A quantidade de memórias deve ser um número inteiro entre 1 e ${TOTAL_MEMORIAS}.`);
  }

  if (horas <= 0 || horas > 500) {
    throw new Error("O tempo de simulação deve ser maior que 0 e no máximo 500 horas.");
  }

  return {
    nome: nome.trim(),
    epoca,
    memorias,
    horas
  };
}

function calcularSincronizacao(dados) {
  const percentual = (dados.memorias / TOTAL_MEMORIAS) * 100;
  const mediaHorasPorMemoria = dados.horas / dados.memorias;

  let patente = "Iniciado da Irmandade";
  if (percentual === 100) {
    patente = "Mestre Assassino (Sincronia Total)";
  } else if (percentual >= 75) {
    patente = "Assassino Veterano";
  } else if (percentual >= 40) {
    patente = "Discípulo em Treinamento";
  }

  return {
    percentual: percentual.toFixed(1),
    mediaHoras: mediaHorasPorMemoria.toFixed(1),
    patente
  };
}


formulario.addEventListener("submit", function (evento) {
  evento.preventDefault();
  const nome = document.getElementById("nome-agente").value;
  const epoca = document.getElementById("epoca").value;
  const memoriasTexto = document.getElementById("memorias-concluidas").value;
  const horasTexto = document.getElementById("horas-jogadas").value;
  try {
    const dadosValidados = validarDadosAnimus(nome, epoca, memoriasTexto, horasTexto);
    const resultado = calcularSincronizacao(dadosValidados);
    caixaResultado.className = "caixa-resultado sucesso";
    caixaResultado.innerHTML = `
      <strong>Sincronização Concluída — Iniciado ${dadosValidados.nome}</strong><br>
      Taxa de Sincronia: <strong>${resultado.percentual}%</strong> (${dadosValidados.memorias}/${TOTAL_MEMORIAS} memórias)<br>
      Ritmo Médio: <strong>${resultado.mediaHoras} horas</strong> por memória<br>
      Classificação: <strong>${resultado.patente}</strong>
    `;
  } catch (erro) {
    caixaResultado.className = "caixa-resultado erro";
    caixaResultado.innerHTML = `<strong>Falha na Sincronização:</strong> ${erro.message}`;
  }
});