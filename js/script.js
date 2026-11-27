// Navegación móvil
const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');
menuToggle.addEventListener('click', () => {
  const isOpen = mainNav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.textContent = isOpen ? '✕' : '☰';
});
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    mainNav.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.textContent = '☰';
  });
});

// Animaciones de entrada al desplazarse
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(element => revealObserver.observe(element));

// Navegación activa según la sección visible
const sections = document.querySelectorAll('main section[id]');
const navLinks = document.querySelectorAll('.nav-link');
const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link => link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`));
    }
  });
}, { rootMargin: '-35% 0px -55% 0px' });
sections.forEach(section => sectionObserver.observe(section));

// Test interactivo de hábitos sostenibles
const questions = [
  { title: '¿Llevas una botella reutilizable?', hint: 'Así puedes evitar comprar botellas de plástico de un solo uso.' },
  { title: '¿Separás los residuos en casa?', hint: 'Separar papel, plástico, vidrio y orgánicos facilita su aprovechamiento.' },
  { title: '¿Planificas tus compras?', hint: 'Una lista ayuda a comprar solo lo necesario y evitar desperdicios.' },
  { title: '¿Apagas luces y aparatos que no utilizas?', hint: 'Pequeños hábitos de ahorro también cuidan los recursos.' }
];
let currentQuestion = 0;
let score = 0;
const questionTitle = document.getElementById('questionTitle');
const questionHint = document.getElementById('questionHint');
const answerList = document.getElementById('answerList');
const questionCount = document.getElementById('questionCount');
const progressFill = document.getElementById('progressFill');
const quizContent = document.getElementById('quizContent');
const quizResult = document.getElementById('quizResult');

function renderQuestion() {
  const question = questions[currentQuestion];
  questionTitle.textContent = question.title;
  questionHint.textContent = question.hint;
  questionCount.textContent = `${String(currentQuestion + 1).padStart(2, '0')} / 04`;
  progressFill.style.width = `${((currentQuestion + 1) / questions.length) * 100}%`;
  answerList.innerHTML = `
    <button class="answer" data-score="1">Sí, casi siempre <span>↗</span></button>
    <button class="answer" data-score="0">Todavía no <span>↗</span></button>`;
}
answerList.addEventListener('click', event => {
  const answer = event.target.closest('.answer');
  if (!answer) return;
  score += Number(answer.dataset.score);
  currentQuestion++;
  if (currentQuestion < questions.length) {
    renderQuestion();
  } else {
    showResult();
  }
});
function showResult() {
  quizContent.classList.add('hidden');
  quizResult.classList.remove('hidden');
  document.getElementById('resultScore').textContent = `${score} de 4`;
  const title = document.getElementById('resultTitle');
  const text = document.getElementById('resultText');
  if (score === 4) {
    title.textContent = '¡Excelente trabajo!';
    text.textContent = 'Ya tienes hábitos positivos. Comparte lo que haces e inspira a otras personas.';
  } else if (score >= 2) {
    title.textContent = '¡Vas por buen camino!';
    text.textContent = 'Ya tienes algunas buenas prácticas. Elige un hábito nuevo para esta semana.';
  } else {
    title.textContent = 'Todo empieza con un paso.';
    text.textContent = 'No necesitas cambiar todo hoy. Escoge una acción sencilla y conviértela en rutina.';
  }
  questionCount.textContent = 'COMPLETADO';
  progressFill.style.width = '100%';
}
document.getElementById('restartQuiz').addEventListener('click', () => {
  currentQuestion = 0;
  score = 0;
  quizContent.classList.remove('hidden');
  quizResult.classList.add('hidden');
  renderQuestion();
});
