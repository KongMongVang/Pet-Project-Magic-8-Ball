document.addEventListener('DOMContentLoaded', () => {
  const viewWelcome  = document.getElementById('view-welcome');
  const viewQuestion = document.getElementById('view-question');
  const viewAnswer   = document.getElementById('view-answer');

  const nameInput     = document.getElementById('nameInput');
  const questionInput = document.getElementById('questionInput');
  const greeting      = document.getElementById('greeting');
  const answerText    = document.getElementById('answerText');

  const saveNameBtn   = document.getElementById('saveName');
  const backBtn       = document.getElementById('backToWelcome');
  const askBtn        = document.getElementById('ask');
  const askAnotherBtn = document.getElementById('askAnother');
  const resetBtn      = document.getElementById('reset');

  // Helpers
  // Show exactly one view at a time
  function showView(target) {
    [viewWelcome, viewQuestion, viewAnswer].forEach(v => {
      v.classList.remove('active');
      v.hidden = true;
    });
    target.classList.add('active');
    target.hidden = false;
  }

  const focusSoon = el => setTimeout(() => el.focus(), 0);

  // Reusable "Enter to click a button" helper
  function onEnter(input, button) {
    input.addEventListener('keydown', e => {
      if (e.key === 'Enter') button.click();
    });
  }

  // Random Magic 8-Ball answer
  function randomAnswer() {
    const answers = [
      "It is certain.", "It is decidedly so.", "Without a doubt.", "Yes, definitely.", "You may rely on it.",
      "As I see it, yes.", "Most likely.", "Outlook good.", "Yes.", "Signs point to yes.",
      "Reply hazy, try again.", "Ask again later.", "Better not tell you now.", "Cannot predict now.", "Concentrate and ask again.",
      "Don't count on it.", "My reply is no.", "My sources say no.", "Outlook not so good.", "Very doubtful."
    ];
    return answers[Math.floor(Math.random() * answers.length)];
  }

  // Flow & Event wiring
  // Save name then go to Question view
  saveNameBtn.addEventListener('click', () => {
    const name = nameInput.value.trim();
    if (!name) { nameInput.focus(); return; }
    greeting.textContent = `Hello, ${name}.`;
    showView(viewQuestion);
    focusSoon(questionInput);
  });
  onEnter(nameInput, saveNameBtn);

  // Back to Welcome
  backBtn.addEventListener('click', () => {
    showView(viewWelcome);
    focusSoon(nameInput);
  });

  // Ask the show random answer
  askBtn.addEventListener('click', () => {
    const q = questionInput.value.trim();
    if (!q) { questionInput.focus(); return; }
    answerText.textContent = randomAnswer();
    showView(viewAnswer);
  });
  onEnter(questionInput, askBtn);

  // Ask another then return to Question
  askAnotherBtn.addEventListener('click', () => {
    questionInput.value = "";
    showView(viewQuestion);
    focusSoon(questionInput);
  });

  // Reset then clear all and return to Welcome
  resetBtn.addEventListener('click', () => {
    nameInput.value = "";
    questionInput.value = "";
    answerText.textContent = "—";
    showView(viewWelcome);
    focusSoon(nameInput);
  });

  // Init
  showView(viewWelcome);
  nameInput.focus();
});
