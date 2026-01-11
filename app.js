// Estado da aplicação
let currentScreen = 'home';
let currentSubject = null;
let currentQuestionIndex = 0;
let score = 0;
let isAnswered = false;
let userData = null;
let theme = localStorage.getItem('edu_theme') || 'light';

// Elementos DOM
const homeScreen = document.getElementById('homeScreen');
const quizScreen = document.getElementById('quizScreen');
const resultScreen = document.getElementById('resultScreen');
const subjectsGrid = document.getElementById('subjectsGrid');
const modalOverlay = document.getElementById('modalOverlay');
const userBadge = document.getElementById('userBadge');
const themeIcon = document.getElementById('themeIcon');

// Inicialização
document.addEventListener('DOMContentLoaded', () => {
  loadUserData();
  applyTheme();
  renderSubjects();
});

// Carregar dados do usuário
function loadUserData() {
  const saved = localStorage.getItem('edu_user_data');
  if (saved) {
    userData = JSON.parse(saved);
    updateUserBadge();
  }
}

// Atualizar badge do usuário
function updateUserBadge() {
  if (userData && userBadge) {
    userBadge.textContent = `${userData.name} • ${userData.grade}`;
    userBadge.style.display = 'block';
  }
}

// Tema
function toggleTheme() {
  theme = theme === 'light' ? 'dark' : 'light';
  localStorage.setItem('edu_theme', theme);
  applyTheme();
}

function applyTheme() {
  if (theme === 'dark') {
    document.body.classList.add('dark');
    themeIcon.textContent = '☀️';
  } else {
    document.body.classList.remove('dark');
    themeIcon.textContent = '🌙';
  }
}

// Renderizar matérias na home
function renderSubjects() {
  subjectsGrid.innerHTML = SUBJECTS.map(subject => `
    <div class="subject-card" onclick="startQuiz('${subject.id}')">
      <span class="subject-icon">${subject.icon}</span>
      <h3 class="subject-name">${subject.name}</h3>
      <p class="subject-desc">${subject.description}</p>
      <div class="subject-cta">Começar agora →</div>
    </div>
  `).join('');
}

// Navegação
function showScreen(screenName) {
  homeScreen.style.display = 'none';
  quizScreen.style.display = 'none';
  resultScreen.style.display = 'none';

  if (screenName === 'home') homeScreen.style.display = 'block';
  if (screenName === 'quiz') quizScreen.style.display = 'block';
  if (screenName === 'result') resultScreen.style.display = 'block';

  currentScreen = screenName;
}

function goHome() {
  currentSubject = null;
  currentQuestionIndex = 0;
  score = 0;
  isAnswered = false;
  showScreen('home');
}


// Iniciar quiz
function startQuiz(subjectId) {
  currentSubject = SUBJECTS.find(s => s.id === subjectId);
  currentQuestionIndex = 0;
  score = 0;
  isAnswered = false;
  
  document.getElementById('subjectLabel').textContent = currentSubject.name;
  showScreen('quiz');
  renderQuestion();
}

// Renderizar questão atual
function renderQuestion() {
  const question = currentSubject.questions[currentQuestionIndex];
  const total = currentSubject.questions.length;
  
  document.getElementById('questionCounter').textContent = `${currentQuestionIndex + 1}/${total}`;
  document.getElementById('questionText').textContent = question.text;
  
  // Atualizar barra de progresso
  const progress = ((currentQuestionIndex + 1) / total) * 100;
  document.getElementById('progressFill').style.width = `${progress}%`;
  
  // Renderizar opções
  const optionsContainer = document.getElementById('optionsContainer');
  const letters = ['A', 'B', 'C', 'D'];
  
  optionsContainer.innerHTML = question.options.map((option, index) => `
    <button class="option-btn" onclick="selectOption(${index})" id="option-${index}">
      <span class="option-letter">${letters[index]}</span>
      ${option}
    </button>
  `).join('');
  
  // Esconder feedback
  document.getElementById('feedback').style.display = 'none';
  isAnswered = false;
}

// Selecionar opção
function selectOption(index) {
  if (isAnswered) return;
  isAnswered = true;
  
  const question = currentSubject.questions[currentQuestionIndex];
  const isCorrect = index === question.correctAnswer;
  
  if (isCorrect) {
    score++;
  }
  
  // Aplicar estilos nas opções
  const options = document.querySelectorAll('.option-btn');
  options.forEach((btn, i) => {
    btn.disabled = true;
    
    if (i === question.correctAnswer) {
      btn.classList.add('correct');
    } else if (i === index && !isCorrect) {
      btn.classList.add('wrong');
    } else {
      btn.classList.add('disabled');
    }
  });
  
  // Mostrar feedback
  const feedback = document.getElementById('feedback');
  feedback.textContent = isCorrect ? '🎉 Mandou bem!' : '💡 Opa, quase lá!';
  feedback.style.display = 'block';
  
  // Avançar após delay
  setTimeout(() => {
    if (currentQuestionIndex < currentSubject.questions.length - 1) {
      currentQuestionIndex++;
      renderQuestion();
    } else {
      showResult();
    }
  }, 1200);
}

// Mostrar resultado
function showResult() {
  const total = currentSubject.questions.length;
  const percentage = Math.round((score / total) * 100);
  
  let emoji, message;
  
  if (percentage === 100) {
    emoji = '🏆';
    message = 'Incrível! Você é um verdadeiro mestre nesta matéria.';
  } else if (percentage >= 70) {
    emoji = '⭐';
    message = 'Excelente desempenho! Continue focado assim.';
  } else if (percentage >= 50) {
    emoji = '💪';
    message = 'Bom trabalho! Praticar mais vai te levar ainda mais longe.';
  } else {
    emoji = '🌱';
    message = 'Não desanime! O aprendizado é uma caminhada. Vamos tentar de novo?';
  }
  
  document.getElementById('resultEmoji').textContent = emoji;
  document.getElementById('resultPercentage').textContent = `${percentage}%`;
  document.getElementById('resultTitle').textContent = userData ? `Parabéns, ${userData.name}!` : 'Exercício Concluído!';
  document.getElementById('resultScore').innerHTML = `Você acertou <span class="score-highlight">${score}</span> de ${total} questões.`;
  document.getElementById('resultMessage').textContent = `"${message}"`;
  
  showScreen('result');
  
  // Mostrar modal se for primeiro quiz
  if (!userData) {
    setTimeout(() => {
      modalOverlay.style.display = 'flex';
    }, 500);
  }
}

// Tentar novamente
function retryQuiz() {
  if (currentSubject) {
    startQuiz(currentSubject.id);
  }
}

// Salvar dados do usuário
function saveUser(event) {
  event.preventDefault();
  
  const name = document.getElementById('userName').value.trim();
  const grade = document.getElementById('userGrade').value;
  
  if (name && grade) {
    userData = { name, grade };
    localStorage.setItem('edu_user_data', JSON.stringify(userData));
    updateUserBadge();
    modalOverlay.style.display = 'none';
    
    // Atualizar título do resultado
    document.getElementById('resultTitle').textContent = `Parabéns, ${userData.name}!`;
  }
}
