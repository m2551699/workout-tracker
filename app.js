// ===== КОНФИГУРАЦИЯ ПРОГРАММЫ =====
const PROGRAM_CONFIG = {
  totalWorkouts: 12,
  workoutsPerWeek: 3,
  totalWeeks: 4,
  startDay: 2 // Начали с Дня 2
};

// ===== ДАННЫЕ ТРЕНИРОВОК =====
const WORKOUT_PROGRAM = {
  day1: {
    name: 'ДЕНЬ 1',
    type: 'СИЛОВАЯ',
    duration: '40–50 МИН',
    warmup: {
      time: '3–4 мин',
      desc: 'Суставная гимнастика + лёгкая растяжка'
    },
    exercises: [
      {
        name: 'Присед с гантелями',
        sets: 3,
        reps: 10,
        weight: '2×14 кг',
        technique: 'Спина прямая, глубина до параллели',
        icon: '🏋️',
        svgIcon: 'squat'
      },
      {
        name: 'Жим гантелей лёжа',
        sets: 3,
        reps: 10,
        weight: '2×12 кг',
        technique: 'Локти под углом 45°, контролируемое опускание',
        icon: '💪',
        svgIcon: 'press'
      },
      {
        name: 'Тяга в наклоне',
        sets: 3,
        reps: 10,
        weight: '2×14 кг',
        technique: 'Корпус наклонён, тянем к поясу',
        icon: '🔄',
        svgIcon: 'row'
      },
      {
        name: 'Выпады',
        sets: 3,
        reps: '10/нога',
        weight: '2×10 кг',
        technique: 'Колено не выходит за носок',
        icon: '🦵',
        svgIcon: 'lunge'
      },
      {
        name: 'Ролик с колен',
        sets: 3,
        reps: 8,
        weight: '—',
        technique: 'Пресс напряжён, не прогибать поясницу',
        icon: '🔥',
        svgIcon: 'roller'
      },
      {
        name: 'Скручивания',
        sets: 3,
        reps: 15,
        weight: '—',
        technique: 'Подъём лопаток, шея расслаблена',
        icon: '🎯',
        svgIcon: 'crunch'
      },
      {
        name: 'Эллипс',
        sets: '—',
        reps: '—',
        weight: '15–20 мин (пульс 110–115)',
        technique: 'Равномерный темп',
        icon: '🏃',
        svgIcon: 'elliptical'
      }
    ]
  },
  day2: {
    name: 'ДЕНЬ 2',
    type: 'КАРДИО ИНТЕРВАЛЫ',
    duration: '40–45 МИН',
    warmup: {
      time: '5 мин',
      desc: 'Лёгкий темп на эллипсе'
    },
    exercises: [
      {
        name: 'Эллипс интервалы',
        sets: 6,
        reps: 'циклов',
        weight: '1 мин быстро (135–140), 2 мин спокойно (110–115)',
        technique: 'Следить за пульсом, 3 мин отдых между циклами',
        icon: '⚡',
        svgIcon: 'intervals'
      },
      {
        name: 'Заминка',
        sets: 1,
        reps: '—',
        weight: '5 мин',
        technique: 'Постепенное снижение темпа',
        icon: '🧘',
        svgIcon: 'cooldown'
      }
    ]
  },
  day3: {
    name: 'ДЕНЬ 3',
    type: 'ГРЕБЛЯ + КОР',
    duration: '40–50 МИН',
    warmup: {
      time: '5 мин',
      desc: 'Лёгкая гребля + суставная гимнастика'
    },
    exercises: [
      {
        name: 'Гребля',
        sets: '—',
        reps: '—',
        weight: '35 мин (пульс 110–120)',
        technique: 'Ровный темп, техника дыхания',
        icon: '🚣',
        svgIcon: 'rowing'
      },
      {
        name: 'Ролик',
        sets: 2,
        reps: 8,
        weight: '—',
        technique: 'Пресс напряжён, контролировать движение',
        icon: '🔥',
        svgIcon: 'roller'
      },
      {
        name: 'Наклоны в стороны',
        sets: 2,
        reps: '15/сторона',
        weight: '10–12 кг',
        technique: 'Корпус стабилен, наклон только в сторону',
        icon: '↔️',
        svgIcon: 'sidebend'
      },
      {
        name: 'Подъёмы колен',
        sets: 2,
        reps: 15,
        weight: '—',
        technique: 'Вис на перекладине, колени к груди',
        icon: '📈',
        svgIcon: 'kneeraise'
      },
      {
        name: 'Ягодичный мост',
        sets: 2,
        reps: 15,
        weight: '20 кг',
        technique: 'Таз вверх, сжать ягодицы в верхней точке',
        icon: '🍑',
        svgIcon: 'bridge'
      }
    ]
  }
};

// ===== ВЕСА ДЛЯ ДНЯ 1 (с 9 тренировки) =====
const DAY1_WEIGHTS_FROM_WORKOUT_9 = {
  squat: '2×12 кг',
  press: '2×12 кг',
  row: '2×14 кг',
  lunge: '2×8 кг'
};

// ===== НАЧАЛЬНЫЕ ДАННЫЕ (7 выполненных тренировок) =====
const INITIAL_COMPLETED_WORKOUTS = [
  { number: 1, date: '2026-03-04', day: 2 },
  { number: 2, date: '2026-03-07', day: 3 },
  { number: 3, date: '2026-03-10', day: 1 },
  { number: 4, date: '2026-03-12', day: 2 },
  { number: 5, date: '2026-03-14', day: 3 },
  { number: 6, date: '2026-03-16', day: 1 },
  { number: 7, date: '2026-03-18', day: 2 }
];

// ===== СОСТОЯНИЕ ПРИЛОЖЕНИЯ =====
let appState = {
  currentWorkoutNumber: 8,
  totalWorkouts: 12,
  completedWorkouts: [],
  currentWorkoutExercises: []
};

// ===== ИНИЦИАЛИЗАЦИЯ =====
function initApp() {
  loadData();
  
  if (window.location.pathname.includes('workout.html') || 
      window.location.href.includes('workout.html')) {
    initWorkoutScreen();
  } else {
    initHomeScreen();
  }
}

// ===== LOCALSTORAGE =====
function loadData() {
  const saved = localStorage.getItem('workoutData');
  
  if (saved) {
    // Есть сохранённые данные — загружаем их
    const savedData = JSON.parse(saved);
    appState = {
      currentWorkoutNumber: savedData.currentWorkoutNumber || 8,
      totalWorkouts: savedData.totalWorkouts || 12,
      completedWorkouts: savedData.completedWorkouts || [],
      currentWorkoutExercises: []
    };
  } else {
    // Нет сохранённых данных — используем начальные (7 тренировок выполнено)
    appState = {
      currentWorkoutNumber: 8,
      totalWorkouts: 12,
      completedWorkouts: INITIAL_COMPLETED_WORKOUTS,
      currentWorkoutExercises: []
    };
    saveData(); // Сохраняем начальные данные
  }
}

function saveData() {
  localStorage.setItem('workoutData', JSON.stringify(appState));
}

// ===== РАСЧЁТЫ =====
function getCurrentDayNumber(workoutNumber) {
  const startDay = PROGRAM_CONFIG.startDay;
  return ((startDay - 1 + workoutNumber - 1) % 3) + 1;
}

function getCurrentWeek(workoutNumber) {
  return Math.ceil(workoutNumber / 3);
}

function getProgressPercent() {
  return Math.round((appState.currentWorkoutNumber / appState.totalWorkouts) * 100);
}

// ===== ПОЛУЧЕНИЕ ВЕСОВ ДЛЯ ДНЯ 1 =====
function getDay1Weights(workoutNumber) {
  if (workoutNumber >= 9) {
    return DAY1_WEIGHTS_FROM_WORKOUT_9;
  }
  return {
    squat: '2×14 кг',
    press: '2×12 кг',
    row: '2×14 кг',
    lunge: '2×10 кг'
  };
}

// ===== ПОЛУЧЕНИЕ УПРАЖНЕНИЙ С УЧЁТОМ ИЗМЕНЕНИЙ =====
function getExercisesForDay(dayNum, workoutNumber) {
  const baseExercises = JSON.parse(JSON.stringify(WORKOUT_PROGRAM[`day${dayNum}`].exercises));
  
  // Применяем изменения для Дня 1 с 9 тренировки
  if (dayNum === 1 && workoutNumber >= 9) {
    const weights = getDay1Weights(workoutNumber);
    baseExercises[0].weight = weights.squat; // Присед
    baseExercises[1].weight = weights.press; // Жим
    baseExercises[2].weight = weights.row;   // Тяга
    baseExercises[3].weight = weights.lunge; // Выпады
  }
  
  return baseExercises;
}

// ===== SVG ИКОНКИ ДЛЯ УПРАЖНЕНИЙ =====
function getSVGIcon(type) {
  const icons = {
    squat: `<svg viewBox="0 0 64 64" width="40" height="40">
      <circle cx="32" cy="12" r="6" fill="#ccff00"/>
      <line x1="32" y1="18" x2="32" y2="32" stroke="#ccff00" stroke-width="3"/>
      <line x1="32" y1="24" x2="20" y2="20" stroke="#ccff00" stroke-width="3"/>
      <line x1="32" y1="24" x2="44" y2="20" stroke="#ccff00" stroke-width="3"/>
      <line x1="32" y1="32" x2="22" y2="44" stroke="#ccff00" stroke-width="3"/>
      <line x1="32" y1="32" x2="42" y2="44" stroke="#ccff00" stroke-width="3"/>
      <rect x="16" y="46" width="12" height="4" fill="#ccff00"/>
      <rect x="36" y="46" width="12" height="4" fill="#ccff00"/>
    </svg>`,
    
    press: `<svg viewBox="0 0 64 64" width="40" height="40">
      <circle cx="32" cy="14" r="6" fill="#ccff00"/>
      <line x1="32" y1="20" x2="32" y2="30" stroke="#ccff00" stroke-width="3"/>
      <line x1="20" y1="26" x2="44" y2="26" stroke="#ccff00" stroke-width="4"/>
      <line x1="32" y1="30" x2="32" y2="42" stroke="#ccff00" stroke-width="3"/>
      <line x1="32" y1="42" x2="24" y2="52" stroke="#ccff00" stroke-width="3"/>
      <line x1="32" y1="42" x2="40" y2="52" stroke="#ccff00" stroke-width="3"/>
    </svg>`,
    
    row: `<svg viewBox="0 0 64 64" width="40" height="40">
      <circle cx="32" cy="16" r="6" fill="#ccff00"/>
      <line x1="32" y1="22" x2="32" y2="34" stroke="#ccff00" stroke-width="3"/>
      <line x1="32" y1="26" x2="18" y2="22" stroke="#ccff00" stroke-width="3"/>
      <line x1="32" y1="26" x2="46" y2="22" stroke="#ccff00" stroke-width="3"/>
      <path d="M 18 22 L 12 28" stroke="#ccff00" stroke-width="3"/>
      <line x1="32" y1="34" x2="24" y2="46" stroke="#ccff00" stroke-width="3"/>
      <line x1="32" y1="34" x2="40" y2="46" stroke="#ccff00" stroke-width="3"/>
      <line x1="24" y1="46" x2="20" y2="54" stroke="#ccff00" stroke-width="3"/>
      <line x1="40" y1="46" x2="44" y2="54" stroke="#ccff00" stroke-width="3"/>
    </svg>`,
    
    lunge: `<svg viewBox="0 0 64 64" width="40" height="40">
      <circle cx="32" cy="10" r="6" fill="#ccff00"/>
      <line x1="32" y1="16" x2="32" y2="26" stroke="#ccff00" stroke-width="3"/>
      <line x1="32" y1="20" x2="22" y2="16" stroke="#ccff00" stroke-width="3"/>
      <line x1="32" y1="20" x2="42" y2="16" stroke="#ccff00" stroke-width="3"/>
      <line x1="32" y1="26" x2="28" y2="38" stroke="#ccff00" stroke-width="3"/>
      <line x1="32" y1="26" x2="38" y2="40" stroke="#ccff00" stroke-width="3"/>
      <line x1="28" y1="38" x2="26" y2="50" stroke="#ccff00" stroke-width="3"/>
      <line x1="38" y1="40" x2="44" y2="48" stroke="#ccff00" stroke-width="3"/>
    </svg>`,
    
    roller: `<svg viewBox="0 0 64 64" width="40" height="40">
      <circle cx="32" cy="14" r="6" fill="#ccff00"/>
      <line x1="32" y1="20" x2="32" y2="28" stroke="#ccff00" stroke-width="3"/>
      <line x1="32" y1="24" x2="22" y2="20" stroke="#ccff00" stroke-width="3"/>
      <line x1="32" y1="24" x2="42" y2="20" stroke="#ccff00" stroke-width="3"/>
      <ellipse cx="32" cy="42" rx="14" ry="6" fill="none" stroke="#ccff00" stroke-width="3"/>
      <line x1="32" y1="28" x2="32" y2="36" stroke="#ccff00" stroke-width="3"/>
    </svg>`,
    
    crunch: `<svg viewBox="0 0 64 64" width="40" height="40">
      <circle cx="32" cy="18" r="6" fill="#ccff00"/>
      <line x1="32" y1="24" x2="32" y2="34" stroke="#ccff00" stroke-width="3"/>
      <line x1="32" y1="28" x2="22" y2="24" stroke="#ccff00" stroke-width="3"/>
      <line x1="32" y1="28" x2="42" y2="24" stroke="#ccff00" stroke-width="3"/>
      <path d="M 24 34 Q 32 42 40 34" fill="none" stroke="#ccff00" stroke-width="3"/>
      <line x1="24" y1="34" x2="22" y2="44" stroke="#ccff00" stroke-width="3"/>
      <line x1="40" y1="34" x2="42" y2="44" stroke="#ccff00" stroke-width="3"/>
    </svg>`,
    
    elliptical: `<svg viewBox="0 0 64 64" width="40" height="40">
      <circle cx="32" cy="12" r="6" fill="#ccff00"/>
      <line x1="32" y1="18" x2="32" y2="28" stroke="#ccff00" stroke-width="3"/>
      <line x1="32" y1="22" x2="24" y2="18" stroke="#ccff00" stroke-width="3"/>
      <line x1="32" y1="22" x2="40" y2="18" stroke="#ccff00" stroke-width="3"/>
      <ellipse cx="32" cy="42" rx="18" ry="8" fill="none" stroke="#ccff00" stroke-width="2"/>
      <line x1="32" y1="28" x2="32" y2="36" stroke="#ccff00" stroke-width="3"/>
      <circle cx="24" cy="42" r="3" fill="#ccff00"/>
      <circle cx="40" cy="42" r="3" fill="#ccff00"/>
    </svg>`,
    
    intervals: `<svg viewBox="0 0 64 64" width="40" height="40">
      <rect x="8" y="32" width="8" height="20" fill="#ccff00"/>
      <rect x="20" y="24" width="8" height="28" fill="#ccff00"/>
      <rect x="32" y="16" width="8" height="36" fill="#ccff00"/>
      <rect x="44" y="28" width="8" height="24" fill="#ccff00"/>
      <line x1="6" y1="52" x2="54" y2="52" stroke="#ccff00" stroke-width="2"/>
    </svg>`,
    
    cooldown: `<svg viewBox="0 0 64 64" width="40" height="40">
      <circle cx="32" cy="32" r="18" fill="none" stroke="#ccff00" stroke-width="3"/>
      <circle cx="32" cy="32" r="8" fill="#ccff00"/>
      <line x1="32" y1="8" x2="32" y2="14" stroke="#ccff00" stroke-width="2"/>
      <line x1="32" y1="50" x2="32" y2="56" stroke="#ccff00" stroke-width="2"/>
      <line x1="8" y1="32" x2="14" y2="32" stroke="#ccff00" stroke-width="2"/>
      <line x1="50" y1="32" x2="56" y2="32" stroke="#ccff00" stroke-width="2"/>
    </svg>`,
    
    rowing: `<svg viewBox="0 0 64 64" width="40" height="40">
      <circle cx="32" cy="16" r="6" fill="#ccff00"/>
      <line x1="32" y1="22" x2="32" y2="32" stroke="#ccff00" stroke-width="3"/>
      <line x1="32" y1="26" x2="22" y2="22" stroke="#ccff00" stroke-width="3"/>
      <line x1="32" y1="26" x2="42" y2="22" stroke="#ccff00" stroke-width="3"/>
      <line x1="32" y1="32" x2="24" y2="40" stroke="#ccff00" stroke-width="3"/>
      <line x1="32" y1="32" x2="40" y2="40" stroke="#ccff00" stroke-width="3"/>
      <line x1="18" y1="44" x2="46" y2="44" stroke="#ccff00" stroke-width="3"/>
      <line x1="18" y1="44" x2="16" y2="50" stroke="#ccff00" stroke-width="2"/>
      <line x1="46" y1="44" x2="48" y2="50" stroke="#ccff00" stroke-width="2"/>
    </svg>`,
    
    sidebend: `<svg viewBox="0 0 64 64" width="40" height="40">
      <circle cx="32" cy="12" r="6" fill="#ccff00"/>
      <line x1="32" y1="18" x2="32" y2="30" stroke="#ccff00" stroke-width="3"/>
      <line x1="32" y1="22" x2="22" y2="18" stroke="#ccff00" stroke-width="3"/>
      <line x1="32" y1="22" x2="42" y2="18" stroke="#ccff00" stroke-width="3"/>
      <path d="M 32 30 Q 24 36 24 44" fill="none" stroke="#ccff00" stroke-width="3"/>
      <line x1="32" y1="30" x2="40" y2="38" stroke="#ccff00" stroke-width="3"/>
      <line x1="24" y1="44" x2="22" y2="52" stroke="#ccff00" stroke-width="3"/>
      <line x1="40" y1="38" x2="44" y2="46" stroke="#ccff00" stroke-width="3"/>
      <path d="M 14 36 Q 18 40 22 36" fill="none" stroke="#ccff00" stroke-width="2"/>
      <path d="M 42 32 Q 46 36 50 32" fill="none" stroke="#ccff00" stroke-width="2"/>
    </svg>`,
    
    kneeraise: `<svg viewBox="0 0 64 64" width="40" height="40">
      <line x1="32" y1="4" x2="32" y2="16" stroke="#ccff00" stroke-width="3"/>
      <line x1="24" y1="4" x2="40" y2="4" stroke="#ccff00" stroke-width="3"/>
      <circle cx="32" cy="22" r="6" fill="#ccff00"/>
      <line x1="32" y1="28" x2="32" y2="36" stroke="#ccff00" stroke-width="3"/>
      <line x1="32" y1="32" x2="24" y2="28" stroke="#ccff00" stroke-width="3"/>
      <line x1="32" y1="32" x2="40" y2="28" stroke="#ccff00" stroke-width="3"/>
      <line x1="32" y1="36" x2="28" y2="44" stroke="#ccff00" stroke-width="3"/>
      <line x1="32" y1="36" x2="38" y2="46" stroke="#ccff00" stroke-width="3"/>
    </svg>`,
    
    bridge: `<svg viewBox="0 0 64 64" width="40" height="40">
      <circle cx="32" cy="46" r="6" fill="#ccff00"/>
      <line x1="32" y1="40" x2="32" y2="32" stroke="#ccff00" stroke-width="3"/>
      <line x1="32" y1="36" x2="22" y2="32" stroke="#ccff00" stroke-width="3"/>
      <line x1="32" y1="36" x2="42" y2="32" stroke="#ccff00" stroke-width="3"/>
      <path d="M 22 32 Q 32 24 42 32" fill="none" stroke="#ccff00" stroke-width="3"/>
      <line x1="22" y1="32" x2="18" y2="24" stroke="#ccff00" stroke-width="3"/>
      <line x1="42" y1="32" x2="46" y2="24" stroke="#ccff00" stroke-width="3"/>
      <line x1="18" y1="52" x2="46" y2="52" stroke="#ccff00" stroke-width="2"/>
    </svg>`
  };
  
  return icons[type] || icons.squat;
}

// ===== ГЛАВНЫЙ ЭКРАН =====
function initHomeScreen() {
  // Прогресс
  document.getElementById('current-workout').textContent = appState.currentWorkoutNumber;
  document.getElementById('total-workouts').textContent = appState.totalWorkouts;
  document.getElementById('progress-percent').textContent = getProgressPercent() + '%';
  document.getElementById('progress-bar').style.width = getProgressPercent() + '%';
  document.getElementById('current-week').textContent = getCurrentWeek(appState.currentWorkoutNumber);
  
  // Дата
  const now = new Date();
  const dateOptions = { day: 'numeric', month: 'long', year: 'numeric' };
  const dayOptions = { weekday: 'short' };
  document.getElementById('current-date').textContent = now.toLocaleDateString('ru-RU', dateOptions).toUpperCase();
  document.getElementById('current-day').textContent = dayOptions.weekday.toUpperCase() + ' · 40–50 МИН';
  
  // Информация о тренировке
  const dayNum = getCurrentDayNumber(appState.currentWorkoutNumber);
  const dayData = WORKOUT_PROGRAM[`day${dayNum}`];
  document.getElementById('workout-day').textContent = dayData.name;
  document.getElementById('workout-type').textContent = dayData.type;
  
  // Кнопка старта
  document.getElementById('start-workout-btn').addEventListener('click', () => {
    window.location.href = 'workout.html';
  });
  
  // История
  renderHistory();
  
  // Настройки
  document.getElementById('reset-btn').addEventListener('click', resetProgress);
  document.getElementById('edit-btn').addEventListener('click', editWorkoutNumber);
}

function renderHistory() {
  const historyList = document.getElementById('history-list');
  historyList.innerHTML = '';
  
  console.log('Completed workouts:', appState.completedWorkouts); // Для отладки
  
  if (!appState.completedWorkouts || appState.completedWorkouts.length === 0) {
    historyList.innerHTML = '<p style="color: var(--text-gray); font-size: 14px;">Пока нет завершённых тренировок</p>';
    return;
  }
  
  // Показываем последние 5 тренировок
  const recentWorkouts = appState.completedWorkouts.slice(-5).reverse();
  
  recentWorkouts.forEach(workout => {
    const item = document.createElement('div');
    item.className = 'history-item';
    
    // Форматируем дату
    let dateStr;
    if (workout.date) {
      const dateObj = new Date(workout.date);
      dateStr = dateObj.toLocaleDateString('ru-RU');
    } else {
      dateStr = '—';
    }
    
    item.innerHTML = `
      <span>Тренировка #${workout.number} · День ${workout.day}</span>
      <span>${dateStr}</span>
    `;
    historyList.appendChild(item);
  });
}

function resetProgress() {
  if (confirm('⚠️ Вы уверены? Весь прогресс будет сброшен.\n\nЭто действие нельзя отменить!')) {
    appState = {
      currentWorkoutNumber: 1,
      totalWorkouts: 12,
      completedWorkouts: [],
      currentWorkoutExercises: []
    };
    saveData();
    location.reload();
  }
}

function editWorkoutNumber() {
  const modal = document.createElement('div');
  modal.className = 'modal active';
  modal.innerHTML = `
    <div class="modal-content">
      <h3 class="modal-title">Изменить номер тренировки</h3>
      <input type="number" class="modal-input" id="edit-input" min="1" max="12" value="${appState.currentWorkoutNumber}">
      <div class="modal-buttons">
        <button class="modal-btn modal-btn-cancel" id="modal-cancel">Отмена</button>
        <button class="modal-btn modal-btn-confirm" id="modal-confirm">Сохранить</button>
      </div>
    </div>
  `;
  document.body.appendChild(modal);
  
  document.getElementById('modal-cancel').addEventListener('click', () => {
    modal.remove();
  });
  
  document.getElementById('modal-confirm').addEventListener('click', () => {
    const newValue = parseInt(document.getElementById('edit-input').value);
    if (newValue >= 1 && newValue <= 12) {
      appState.currentWorkoutNumber = newValue;
      saveData();
      location.reload();
    } else {
      alert('Введите число от 1 до 12');
    }
  });
}

// ===== ЭКРАН ТРЕНИРОВКИ =====
function initWorkoutScreen() {
  const dayNum = getCurrentDayNumber(appState.currentWorkoutNumber);
  const dayData = WORKOUT_PROGRAM[`day${dayNum}`];
  
  // Заголовок
  document.getElementById('workout-main-title').textContent = dayData.type;
  
  // Дата
  const now = new Date();
  const dateOptions = { day: 'numeric', month: 'long', year: 'numeric' };
  const dayOptions = { weekday: 'short' };
  document.getElementById('workout-date').textContent = now.toLocaleDateString('ru-RU', dateOptions).toUpperCase();
  document.getElementById('workout-duration').textContent = dayOptions.weekday.toUpperCase() + ' · ' + dayData.duration;
  document.getElementById('today-date').textContent = now.toLocaleDateString('ru-RU');
  
  // Мини-прогресс
  document.getElementById('mini-current').textContent = appState.currentWorkoutNumber;
  document.getElementById('mini-total').textContent = appState.totalWorkouts;
  document.getElementById('mini-progress-fill').style.width = getProgressPercent() + '%';
  
  // Разминка
  document.getElementById('warmup-time').textContent = dayData.warmup.time;
  document.getElementById('warmup-desc').textContent = dayData.warmup.desc;
  
  // Метка раздела
  const sectionLabels = {
    day1: '// СИЛОВАЯ',
    day2: '// КАРДИО',
    day3: '// ГРЕБЛЯ + КОР'
  };
  document.getElementById('section-label').textContent = sectionLabels[`day${dayNum}`];
  
  // Упражнения с учётом изменений
  const exercises = getExercisesForDay(dayNum, appState.currentWorkoutNumber);
  appState.currentWorkoutExercises = exercises.map((ex, index) => ({
    ...ex,
    completed: false,
    id: index
  }));
  
  renderExercises();
  
  // Кнопка назад
  document.getElementById('back-btn').addEventListener('click', () => {
    window.location.href = 'index.html';
  });
  
  // Кнопка завершения
  document.getElementById('complete-btn').addEventListener('click', completeWorkout);
}

function renderExercises() {
  const list = document.getElementById('exercises-list');
  list.innerHTML = '';
  
  appState.currentWorkoutExercises.forEach((exercise, index) => {
    const card = document.createElement('div');
    card.className = `exercise-card ${exercise.completed ? 'completed' : ''}`;
    card.innerHTML = `
      <div class="exercise-header">
        <div class="exercise-icon">
          ${getSVGIcon(exercise.svgIcon)}
        </div>
        <div class="exercise-info">
          <h3 class="exercise-name">${exercise.name}</h3>
          <p class="exercise-details">${exercise.sets} × ${exercise.reps} · ${exercise.weight}</p>
        </div>
      </div>
      <p class="exercise-technique">${exercise.technique}</p>
      <span class="exercise-number">${index + 1}</span>
      <button class="exercise-check ${exercise.completed ? 'checked' : ''}" data-index="${index}">
        ${exercise.completed ? '✓' : ''}
      </button>
    `;
    list.appendChild(card);
  });
  
  // Обработчики чекбоксов
  document.querySelectorAll('.exercise-check').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const index = parseInt(e.target.dataset.index);
      toggleExercise(index);
    });
  });
  
  updateCompleteCount();
}

function toggleExercise(index) {
  appState.currentWorkoutExercises[index].completed = !appState.currentWorkoutExercises[index].completed;
  renderExercises();
  
  if (navigator.vibrate) {
    navigator.vibrate(50);
  }
}

function updateCompleteCount() {
  const completed = appState.currentWorkoutExercises.filter(ex => ex.completed).length;
  const total = appState.currentWorkoutExercises.length;
  document.getElementById('completed-count').textContent = completed;
  document.getElementById('total-count').textContent = total;
  
  const completeBtn = document.getElementById('complete-btn');
  completeBtn.disabled = completed === 0;
}

function completeWorkout() {
  const completed = appState.currentWorkoutExercises.filter(ex => ex.completed).length;
  const total = appState.currentWorkoutExercises.length;
  
  if (completed < total) {
    if (!confirm(`Вы выполнили ${completed} из ${total} упражнений.\n\nЗавершить тренировку?`)) {
      return;
    }
  }
  
  // Сохраняем тренировку
  const dayNum = getCurrentDayNumber(appState.currentWorkoutNumber);
  const now = new Date();
  appState.completedWorkouts.push({
    number: appState.currentWorkoutNumber,
    date: now.toISOString(),
    day: dayNum
  });
  
  // Увеличиваем счётчик
  appState.currentWorkoutNumber++;
  
  // Сохраняем
  saveData();
  
  // Уведомление
  if (appState.currentWorkoutNumber > appState.totalWorkouts) {
    alert('🎉 Поздравляем! Фаза 1 завершена!');
  } else {
    alert('✅ Тренировка завершена! Так держать!');
  }
  
  // Возврат на главную
  window.location.href = 'index.html';
}

// ===== ЗАПУСК =====
document.addEventListener('DOMContentLoaded', initApp);