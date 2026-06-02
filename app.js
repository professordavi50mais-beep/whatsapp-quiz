const levels = [
  {
    name: "Nivel 1",
    theme: "Fundamentos",
    questions: [
      {
        text: "O que significa o tique duplo azul em uma conversa individual?",
        options: [
          "A mensagem foi lida pela outra pessoa.",
          "A mensagem ainda esta sendo enviada.",
          "A mensagem foi apagada para todos.",
          "A pessoa bloqueou suas confirmacoes."
        ],
        correct: 0,
        explanation: "Em conversas individuais, os dois tiques azuis indicam leitura quando as confirmacoes de leitura estao ativas."
      },
      {
        text: "Qual recurso permite publicar fotos, videos ou textos que desaparecem depois de 24 horas?",
        options: ["Status", "Comunidades", "Lista de transmissao", "Mensagem fixada"],
        correct: 0,
        explanation: "O Status e usado para compartilhar atualizacoes temporarias com contatos escolhidos."
      },
      {
        text: "O que uma lista de transmissao faz?",
        options: [
          "Envia a mesma mensagem para varios contatos em conversas separadas.",
          "Cria um grupo publico com todos os seus contatos.",
          "Publica uma mensagem no Status automaticamente.",
          "Apaga conversas antigas de uma vez."
        ],
        correct: 0,
        explanation: "A lista de transmissao envia mensagens separadamente, sem criar uma conversa em grupo."
      },
      {
        text: "Para que serve silenciar uma conversa?",
        options: [
          "Reduzir notificacoes daquela conversa pelo periodo escolhido.",
          "Bloquear a pessoa para sempre.",
          "Apagar todas as mensagens antigas.",
          "Sair automaticamente de um grupo."
        ],
        correct: 0,
        explanation: "Silenciar controla alertas sem apagar a conversa e sem bloquear contatos."
      },
      {
        text: "Qual acao ajuda a encontrar uma conversa importante mais rapido?",
        options: [
          "Fixar a conversa no topo da lista.",
          "Encaminhar a conversa para todos.",
          "Desativar o backup.",
          "Trocar a foto do perfil."
        ],
        correct: 0,
        explanation: "Conversas fixadas ficam no topo da lista, facilitando o acesso."
      }
    ]
  },
  {
    name: "Nivel 2",
    theme: "Privacidade",
    questions: [
      {
        text: "Para que serve a verificacao em duas etapas?",
        options: [
          "Adicionar um PIN extra ao registrar sua conta.",
          "Esconder seu nome em todos os grupos.",
          "Impedir o recebimento de chamadas.",
          "Transformar mensagens em figurinhas."
        ],
        correct: 0,
        explanation: "A verificacao em duas etapas adiciona um PIN para proteger o registro da conta."
      },
      {
        text: "Quando voce bloqueia um contato, o que acontece?",
        options: [
          "Ele deixa de conseguir enviar mensagens e ligar para voce pelo WhatsApp.",
          "Ele e removido automaticamente de todos os grupos em comum.",
          "Ele recebe sua localizacao atual.",
          "Ele vira administrador dos seus grupos."
        ],
        correct: 0,
        explanation: "Bloquear impede mensagens e chamadas diretas daquele contato pelo WhatsApp."
      },
      {
        text: "Qual configuracao ajuda a limitar quem ve sua foto de perfil?",
        options: [
          "Privacidade da foto do perfil.",
          "Tema escuro.",
          "Backup automatico.",
          "Notificacoes de chamada."
        ],
        correct: 0,
        explanation: "As opcoes de privacidade permitem escolher quem pode ver dados como foto, visto por ultimo e recado."
      },
      {
        text: "O que e mais seguro fazer ao receber mensagem de numero desconhecido pedindo dinheiro?",
        options: [
          "Confirmar por outro canal antes de responder ou transferir.",
          "Enviar o dinheiro rapidamente.",
          "Compartilhar seus codigos para ajudar.",
          "Encaminhar a mensagem para todos os grupos."
        ],
        correct: 0,
        explanation: "Golpes usam urgencia. Confirmar por outro canal reduz o risco de fraude."
      },
      {
        text: "Qual informacao voce nunca deve compartilhar em uma conversa suspeita?",
        options: [
          "Codigo de verificacao recebido por SMS ou chamada.",
          "Um emoji.",
          "Um horario disponivel.",
          "Uma figurinha comum."
        ],
        correct: 0,
        explanation: "Codigos de verificacao podem ser usados para tentar registrar sua conta em outro aparelho."
      }
    ]
  },
  {
    name: "Nivel 3",
    theme: "Grupos e comunidades",
    questions: [
      {
        text: "Em grupos, para que serve uma enquete?",
        options: [
          "Coletar votos ou opinioes dos participantes.",
          "Apagar o historico do grupo.",
          "Alterar a foto de todos os contatos.",
          "Desativar a internet dos membros."
        ],
        correct: 0,
        explanation: "Enquetes ajudam a decidir temas, horarios, preferencias e escolhas coletivas."
      },
      {
        text: "Qual recurso ajuda a reunir varios grupos relacionados em um mesmo espaco?",
        options: ["Comunidades", "Recado", "Backup", "Silenciar notificacoes"],
        correct: 0,
        explanation: "Comunidades organizam grupos relacionados, como escola, condominio, trabalho ou projetos."
      },
      {
        text: "O que um administrador de grupo pode fazer?",
        options: [
          "Gerenciar participantes e algumas configuracoes do grupo.",
          "Ler mensagens apagadas de qualquer pessoa.",
          "Acessar conversas privadas dos membros.",
          "Descobrir senhas de outros contatos."
        ],
        correct: 0,
        explanation: "Administradores gerenciam o grupo, mas nao acessam conversas privadas ou senhas."
      },
      {
        text: "Qual pratica evita excesso de mensagens em grupo?",
        options: [
          "Enviar conteudo relevante e evitar repeticoes.",
          "Responder a tudo com varias mensagens separadas.",
          "Encaminhar correntes sem checar.",
          "Marcar todos os membros em qualquer assunto."
        ],
        correct: 0,
        explanation: "Mensagens relevantes e objetivas mantem grupos mais organizados."
      },
      {
        text: "O que e recomendavel antes de adicionar alguem a um grupo?",
        options: [
          "Verificar se a pessoa quer participar.",
          "Adicionar sem avisar.",
          "Enviar o numero dela a desconhecidos.",
          "Tornar a pessoa administradora automaticamente."
        ],
        correct: 0,
        explanation: "Pedir consentimento evita exposicao indesejada e melhora a convivencia no grupo."
      }
    ]
  },
  {
    name: "Nivel 4",
    theme: "Organizacao e produtividade",
    questions: [
      {
        text: "Para que serve o backup de conversas?",
        options: [
          "Ajudar a restaurar mensagens e midias ao trocar ou recuperar o aparelho.",
          "Publicar conversas no Status automaticamente.",
          "Bloquear todos os contatos sem aviso.",
          "Criar figurinhas com todas as fotos recebidas."
        ],
        correct: 0,
        explanation: "Backups ajudam a recuperar o historico quando a conta e configurada novamente."
      },
      {
        text: "Qual recurso ajuda a destacar uma mensagem importante dentro de uma conversa?",
        options: [
          "Favoritar a mensagem.",
          "Silenciar o contato.",
          "Trocar o papel de parede.",
          "Arquivar todas as conversas."
        ],
        correct: 0,
        explanation: "Mensagens favoritadas ficam mais faceis de encontrar depois."
      },
      {
        text: "O que acontece quando voce arquiva uma conversa?",
        options: [
          "Ela sai da lista principal, mas nao e apagada.",
          "Ela e apagada para todos.",
          "A pessoa e bloqueada.",
          "O backup e desativado."
        ],
        correct: 0,
        explanation: "Arquivar organiza a lista principal sem excluir o conteudo da conversa."
      },
      {
        text: "Qual recurso permite usar o WhatsApp no computador?",
        options: [
          "Aparelhos conectados.",
          "Status.",
          "Recado.",
          "Enquete."
        ],
        correct: 0,
        explanation: "Aparelhos conectados permite vincular o WhatsApp a navegadores ou aplicativos de desktop."
      },
      {
        text: "Qual e a melhor forma de localizar uma mensagem antiga?",
        options: [
          "Usar a busca da conversa ou a busca geral.",
          "Apagar conversas recentes.",
          "Bloquear o contato.",
          "Desinstalar o aplicativo."
        ],
        correct: 0,
        explanation: "A busca ajuda a encontrar textos, contatos e conversas sem mexer no historico."
      }
    ]
  },
  {
    name: "Nivel 5",
    theme: "Uso responsavel",
    questions: [
      {
        text: "Qual pratica e mais segura antes de encaminhar uma noticia recebida pelo WhatsApp?",
        options: [
          "Verificar a informacao em fontes confiaveis antes de repassar.",
          "Encaminhar rapido para avisar mais pessoas.",
          "Apagar o nome de quem enviou e publicar mesmo assim.",
          "Trocar algumas palavras para parecer original."
        ],
        correct: 0,
        explanation: "Confirmar a informacao antes de encaminhar reduz golpes, boatos e desinformacao."
      },
      {
        text: "O que voce deve fazer ao suspeitar de golpe em uma mensagem?",
        options: [
          "Nao clicar em links suspeitos e denunciar ou bloquear quando apropriado.",
          "Enviar seus dados para testar.",
          "Responder com seu codigo de verificacao.",
          "Encaminhar para todos os contatos."
        ],
        correct: 0,
        explanation: "Links suspeitos e pedidos de dados pessoais sao sinais comuns de golpe."
      },
      {
        text: "Qual atitude protege melhor sua privacidade em grupos grandes?",
        options: [
          "Evitar compartilhar dados pessoais desnecessarios.",
          "Enviar documentos pessoais para todos.",
          "Publicar senhas para facilitar acesso.",
          "Permitir que desconhecidos usem sua conta."
        ],
        correct: 0,
        explanation: "Grupos podem ter pessoas com quem voce nao tem relacao direta. Compartilhe so o necessario."
      },
      {
        text: "Por que e importante revisar permissoes e privacidade periodicamente?",
        options: [
          "Para manter o controle sobre quem ve suas informacoes.",
          "Para aumentar o volume das chamadas.",
          "Para trocar automaticamente o numero do celular.",
          "Para apagar todos os contatos."
        ],
        correct: 0,
        explanation: "Configuracoes de privacidade ajudam a controlar exposicao de dados como foto, status e informacoes de perfil."
      },
      {
        text: "Qual e uma boa conduta ao receber uma mensagem ofensiva ou abusiva?",
        options: [
          "Guardar evidencias, bloquear ou denunciar quando necessario.",
          "Responder com mais ofensas.",
          "Compartilhar dados pessoais da pessoa.",
          "Entrar em todos os grupos dela."
        ],
        correct: 0,
        explanation: "Bloquear, denunciar e preservar evidencias sao atitudes mais seguras em situacoes abusivas."
      }
    ]
  }
];

const questionsPerLevel = 5;

const state = {
  levelIndex: 0,
  questionIndex: -1,
  score: 0,
  selected: null,
  answers: [],
  currentOptions: [],
  mode: "start"
};

const els = {
  totalQuestions: document.getElementById("totalQuestions"),
  bestScore: document.getElementById("bestScore"),
  currentScore: document.getElementById("currentScore"),
  currentIndex: document.getElementById("currentIndex"),
  questionLevel: document.getElementById("questionLevel"),
  questionTitle: document.getElementById("questionTitle"),
  progressFill: document.getElementById("progressFill"),
  answerList: document.getElementById("answerList"),
  feedback: document.getElementById("feedback"),
  nextButton: document.getElementById("nextButton"),
  restartButton: document.getElementById("restartButton"),
  reviewList: document.getElementById("reviewList")
};

const savedBestLevel = Number(localStorage.getItem("whatsappQuizBestLevel") || 1);

els.totalQuestions.textContent = String(levels.length * questionsPerLevel);
els.bestScore.textContent = `Nivel ${savedBestLevel}`;

function renderStart() {
  state.levelIndex = 0;
  state.questionIndex = -1;
  state.score = 0;
  state.selected = null;
  state.answers = [];
  state.currentOptions = [];
  state.mode = "start";

  els.currentScore.textContent = "0";
  els.currentIndex.textContent = String(questionsPerLevel);
  els.questionLevel.textContent = "Preparacao";
  els.questionTitle.textContent = "Comece no nivel 1";
  els.progressFill.style.width = "0%";
  els.answerList.innerHTML = "";
  els.feedback.className = "feedback visible";
  els.feedback.textContent = "Cada nivel tem 5 perguntas. Para avancar, voce precisa acertar todas. Se errar qualquer pergunta, volta ao nivel 1.";
  els.nextButton.textContent = "Comecar nivel 1";
  els.nextButton.disabled = false;
  renderReview();
}

function startLevel(levelIndex) {
  state.levelIndex = levelIndex;
  state.questionIndex = 0;
  state.score = 0;
  state.selected = null;
  state.answers = [];
  state.currentOptions = [];
  state.mode = "question";
  renderQuestion();
  renderReview();
}

function renderQuestion() {
  const level = levels[state.levelIndex];
  const question = level.questions[state.questionIndex];
  state.selected = null;
  state.currentOptions = shuffleOptions(question);

  els.currentScore.textContent = String(state.score);
  els.currentIndex.textContent = String(questionsPerLevel);
  els.questionLevel.textContent = `${level.name} - ${level.theme}`;
  els.questionTitle.textContent = question.text;
  els.progressFill.style.width = `${(state.questionIndex / questionsPerLevel) * 100}%`;
  els.feedback.className = "feedback";
  els.feedback.textContent = "";
  els.nextButton.textContent = "Proxima";
  els.nextButton.disabled = true;

  els.answerList.innerHTML = "";
  state.currentOptions.forEach((option, optionIndex) => {
    const button = document.createElement("button");
    button.className = "answer-button";
    button.type = "button";
    button.innerHTML = `<span class="answer-index">${String.fromCharCode(65 + optionIndex)}</span><span>${option.text}</span>`;
    button.addEventListener("click", () => selectAnswer(optionIndex));
    els.answerList.appendChild(button);
  });
}

function selectAnswer(optionIndex) {
  if (state.selected !== null) return;

  const level = levels[state.levelIndex];
  const question = level.questions[state.questionIndex];
  const selectedOption = state.currentOptions[optionIndex];
  const correctOptionIndex = state.currentOptions.findIndex((option) => option.isCorrect);
  const isCorrect = selectedOption.isCorrect;
  state.selected = optionIndex;

  if (isCorrect) state.score += 1;

  state.answers.push({
    question: question.text,
    chosen: selectedOption.text,
    correct: question.options[question.correct],
    isCorrect
  });

  [...els.answerList.children].forEach((button, index) => {
    button.disabled = true;
    if (index === correctOptionIndex) button.classList.add("correct");
    if (index === optionIndex && !isCorrect) button.classList.add("wrong");
  });

  els.currentScore.textContent = String(state.score);
  els.feedback.className = "feedback visible";

  if (!isCorrect) {
    state.mode = "failed";
    els.feedback.innerHTML = `<strong>Resposta incorreta.</strong> ${question.explanation} Voce volta para o nivel 1.`;
    els.nextButton.textContent = state.levelIndex === 0 ? "Tentar nivel 1 novamente" : "Voltar ao nivel 1";
  } else if (state.questionIndex === questionsPerLevel - 1) {
    state.mode = state.levelIndex === levels.length - 1 ? "completed" : "level-complete";
    els.progressFill.style.width = "100%";
    els.feedback.innerHTML = `<strong>Nivel concluido.</strong> ${question.explanation}`;
    els.nextButton.textContent = state.mode === "completed" ? "Ver conquista" : `Avancar para nivel ${state.levelIndex + 2}`;
  } else {
    state.mode = "question-answered";
    els.feedback.innerHTML = `<strong>Resposta correta.</strong> ${question.explanation}`;
    els.nextButton.textContent = "Proxima";
  }

  els.nextButton.disabled = false;
  renderReview();
}

function shuffleOptions(question) {
  return question.options
    .map((text, index) => ({
      text,
      isCorrect: index === question.correct,
      sort: Math.random()
    }))
    .sort((a, b) => a.sort - b.sort)
    .map(({ text, isCorrect }) => ({ text, isCorrect }));
}

function renderReview() {
  if (state.answers.length === 0) {
    els.reviewList.innerHTML = `<p class="empty-state">A revisao aparece conforme voce responde a rodada atual.</p>`;
    return;
  }

  els.reviewList.innerHTML = state.answers
    .map((answer, index) => {
      const status = answer.isCorrect ? "correct" : "wrong";
      const label = answer.isCorrect ? "Acertou" : "Errou";
      return `
        <article class="review-item ${status}">
          <strong>${index + 1}. ${label}</strong>
          <p>${answer.question}</p>
          <p>Sua resposta: ${answer.chosen}</p>
          ${answer.isCorrect ? "" : `<p>Correta: ${answer.correct}</p>`}
        </article>
      `;
    })
    .join("");
}

function renderVictory() {
  const completedLevel = levels.length;
  const best = Math.max(completedLevel, Number(localStorage.getItem("whatsappQuizBestLevel") || 1));
  localStorage.setItem("whatsappQuizBestLevel", String(best));
  els.bestScore.textContent = `Nivel ${best}`;
  els.currentScore.textContent = String(questionsPerLevel);
  els.currentIndex.textContent = String(questionsPerLevel);
  els.progressFill.style.width = "100%";
  els.questionLevel.textContent = "Conquista";
  els.questionTitle.textContent = "Voce concluiu todos os 5 niveis";
  els.answerList.innerHTML = "";
  els.feedback.className = "feedback visible";
  els.feedback.innerHTML = "<strong>Parabens.</strong> Voce acertou uma rodada perfeita em cada nivel e completou o desafio de conhecimento sobre WhatsApp.";
  els.nextButton.textContent = "Jogar novamente";
  els.nextButton.disabled = false;
  state.mode = "victory";
}

function updateBestLevel(nextLevelIndex) {
  const reachedLevel = nextLevelIndex + 1;
  const best = Math.max(reachedLevel, Number(localStorage.getItem("whatsappQuizBestLevel") || 1));
  localStorage.setItem("whatsappQuizBestLevel", String(best));
  els.bestScore.textContent = `Nivel ${best}`;
}

function goNext() {
  if (state.mode === "start" || state.mode === "victory") {
    startLevel(0);
    return;
  }

  if (state.mode === "failed") {
    startLevel(0);
    return;
  }

  if (state.mode === "completed") {
    renderVictory();
    return;
  }

  if (state.mode === "level-complete") {
    const nextLevelIndex = state.levelIndex + 1;
    updateBestLevel(nextLevelIndex);
    startLevel(nextLevelIndex);
    return;
  }

  if (state.mode === "question-answered") {
    state.questionIndex += 1;
    state.mode = "question";
    renderQuestion();
  }
}

els.nextButton.addEventListener("click", goNext);
els.restartButton.addEventListener("click", renderStart);

renderStart();
