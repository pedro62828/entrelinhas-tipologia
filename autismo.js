
    (() => {
      'use strict';

      const choices = [
        'Sim, com frequência',
        'Às vezes ou depende do contexto',
        'Raramente ou não',
        'Não sei dizer',
        'Prefiro não responder'
      ];

      const groups = [
        {
          title: 'Comunicação e interação',
          questions: [
            { prompt: 'Em conversas, é difícil perceber quando entrar, quando é sua vez de falar ou como manter a troca fluindo?', context: 'Pense em situações com uma pessoa ou em grupo; isso pode variar conforme o ambiente.' },
            { prompt: 'Você às vezes entende expressões indiretas, ironia ou brincadeiras de um jeito diferente do que a outra pessoa pretendia?', context: 'Considere se explicações diretas costumam ser mais claras para você.' },
            { prompt: 'Você precisa pensar conscientemente em sinais sociais que outras pessoas parecem perceber sem combinar, como mudanças de tom ou pistas não ditas?', context: 'Não existe um único jeito certo de se comunicar; pense no esforço e no contexto.' }
          ]
        },
        {
          title: 'Sensações e ambiente',
          questions: [
            { prompt: 'Sons, luzes, cheiros, texturas, sabores ou movimento podem afetar bastante seu conforto ou sua concentração?', context: 'Pode ser por serem intensos, inesperados ou difíceis de ignorar.' },
            { prompt: 'Você costuma buscar ou evitar certas sensações para se sentir confortável ou conseguir se concentrar?', context: 'Por exemplo, ajustar luz e som, preferir roupas específicas, movimentar-se ou procurar um ambiente mais tranquilo.' }
          ]
        },
        {
          title: 'Rotina e mudanças',
          questions: [
            { prompt: 'Mudanças de plano ou transições entre atividades podem exigir de você um tempo ou esforço extra?', context: 'Mesmo quando a mudança é boa, pode levar um tempo para se reorganizar.' },
            { prompt: 'Ter previsibilidade, uma sequência familiar ou saber o que esperar faz diferença no seu bem-estar?', context: 'Considere tanto hábitos cotidianos quanto preparação para situações novas.' }
          ]
        },
        {
          title: 'Interesses e atenção',
          questions: [
            { prompt: 'Há assuntos ou atividades que despertam um interesse muito envolvente e para os quais você gosta de dedicar bastante atenção?', context: 'Interesses intensos podem ser de qualquer tema e mudar ao longo da vida.' },
            { prompt: 'Quando está concentrado em algo, pode ser difícil interromper, mudar de foco ou perceber que o tempo passou?', context: 'Pense em situações que são importantes para você, não apenas em tarefas obrigatórias.' }
          ]
        },
        {
          title: 'História e adaptação',
          questions: [
            { prompt: 'Ao lembrar da infância ou adolescência, você reconhece experiências parecidas com alguma das situações acima?', context: 'Se você não tem lembranças claras ou informações sobre essa época, “Não sei dizer” é uma resposta válida.' },
            { prompt: 'Você costuma observar outras pessoas e ajustar conscientemente seu jeito de falar ou agir para se encaixar nas expectativas sociais?', context: 'Considere se isso acontece por escolha, esforço, cansaço ou em alguns ambientes específicos.' },
            { prompt: 'Depois de interações sociais ou ambientes muito exigentes, você costuma precisar de um tempo sozinho ou de descanso para se recompor?', context: 'O descanso pode ajudar por vários motivos; esta pergunta, sozinha, não indica uma condição.' }
          ]
        }
      ];
      const questions = groups.flatMap((group, groupIndex) => group.questions.map(question => ({ ...question, groupIndex })));
      const answers = Object.create(null);
      let current = 0;

      const intro = document.getElementById('inicio');
      const quiz = document.getElementById('quiz');
      const summary = document.getElementById('summary');
      const title = document.getElementById('question-title');
      const context = document.getElementById('question-context');
      const choicesNode = document.getElementById('choices');
      const nextButton = document.getElementById('next-button');
      const previousButton = document.getElementById('previous-button');
      const status = document.getElementById('quiz-status');

      function showQuestion() {
        const question = questions[current];
        document.getElementById('question-number').textContent = `Pergunta ${current + 1}`;
        document.getElementById('step-label').textContent = `Pergunta ${current + 1} de ${questions.length}`;
        document.getElementById('progress-track').setAttribute('aria-valuenow', String(current + 1));
        document.getElementById('progress-fill').style.width = `${((current + 1) / questions.length) * 100}%`;
        title.textContent = question.prompt;
        context.textContent = question.context;
        choicesNode.replaceChildren();
        choices.forEach((choice, index) => {
          const id = `answer-${current}-${index}`;
          const wrapper = document.createElement('div');
          wrapper.className = 'choice';
          const input = document.createElement('input');
          input.type = 'radio';
          input.name = 'answer';
          input.id = id;
          input.value = choice;
          input.checked = answers[current] === choice;
          input.addEventListener('change', () => {
            answers[current] = choice;
            nextButton.disabled = false;
            status.textContent = 'Resposta selecionada. Ela existe apenas na memória desta página.';
          });
          const label = document.createElement('label');
          label.htmlFor = id;
          const mark = document.createElement('span');
          mark.className = 'radio-mark';
          mark.setAttribute('aria-hidden', 'true');
          const text = document.createElement('span');
          text.className = 'choice-text';
          text.textContent = choice;
          label.append(mark, text);
          wrapper.append(input, label);
          choicesNode.append(wrapper);
        });
        previousButton.disabled = current === 0;
        nextButton.disabled = !Object.hasOwn(answers, current);
        nextButton.textContent = current === questions.length - 1 ? 'Ver resumo' : 'Próxima';
        status.textContent = '';
      }

      function openQuiz() {
        intro.hidden = true;
        summary.hidden = true;
        quiz.hidden = false;
        showQuestion();
        title.focus();
      }

      function renderSummary() {
        const content = document.getElementById('summary-content');
        content.replaceChildren();
        groups.forEach((group, groupIndex) => {
          const section = document.createElement('section');
          section.className = 'summary-group';
          const heading = document.createElement('h3');
          heading.textContent = group.title;
          section.append(heading);
          questions.forEach((question, questionIndex) => {
            if (question.groupIndex !== groupIndex) return;
            const item = document.createElement('div');
            item.className = 'summary-item';
            const prompt = document.createElement('p');
            prompt.textContent = question.prompt;
            const answer = document.createElement('p');
            answer.className = 'answer';
            answer.textContent = `Você marcou: ${answers[questionIndex]}`;
            item.append(prompt, answer);
            section.append(item);
          });
          content.append(section);
        });
      }

      document.getElementById('start-button').addEventListener('click', openQuiz);
      previousButton.addEventListener('click', () => {
        if (current > 0) {
          current -= 1;
          showQuestion();
          title.focus();
        }
      });
      nextButton.addEventListener('click', () => {
        if (!Object.hasOwn(answers, current)) return;
        if (current < questions.length - 1) {
          current += 1;
          showQuestion();
          title.focus();
          return;
        }
        renderSummary();
        quiz.hidden = true;
        summary.hidden = false;
        document.getElementById('summary-title').focus();
      });
      document.getElementById('exit-button').addEventListener('click', () => {
        current = 0;
        quiz.hidden = true;
        summary.hidden = true;
        intro.hidden = false;
        document.getElementById('start-button').focus();
      });
      document.getElementById('edit-button').addEventListener('click', () => {
        current = 0;
        openQuiz();
      });
      document.getElementById('clear-button').addEventListener('click', () => {
        Object.keys(answers).forEach(key => delete answers[key]);
        current = 0;
        summary.hidden = true;
        intro.hidden = false;
        document.getElementById('start-button').focus();
      });
    })();
  