const LOOKS = {
  quietLuxury: {
    id: "quietLuxury",
    title: "Тихая роскошь",
    tagline: "Спокойная уверенность без лишнего блеска",
    copy: "Образ строится на качестве ткани, чистых линиях и мягкой палитре. Он выглядит дорого за счёт посадки, фактуры и сдержанных деталей.",
    palette: ["#F4EFE8", "#D8C3B0", "#8C7A6B", "#2F2A27"],
    outfit: [
      "Кашемировый джемпер или шёлковая блуза цвета слоновой кости",
      "Прямые брюки из шерсти или юбка-карандаш",
      "Пальто-халат или жакет спокойного кроя",
      "Лоферы или лаконичные лодочки"
    ],
    makeup: "Ровный тон, мягкий румянец, аккуратные брови и нюдовая помада. Акцент — на ухоженной коже.",
    hair: "Гладкий низкий пучок, хвост или прямые волосы с лёгким блеском.",
    accents: ["Тонкие золотые серьги", "Часы на кожаном ремешке", "Сумка строгой формы"],
    tip: "Добавьте одну фактурную вещь — кашемир, шёлк или замшу — и образ сразу станет глубже."
  },
  softRomance: {
    id: "softRomance",
    title: "Нежная романтика",
    tagline: "Мягкие линии, свет и ощущение лёгкости",
    copy: "Этот образ подходит для свидания, камерного ужина и дней, когда хочется выглядеть тепло и женственно. Главное — плавные силуэты и пастельные оттенки.",
    palette: ["#F8E8E4", "#E7C1C4", "#C9898A", "#6E4B4E"],
    outfit: [
      "Платье или блуза с мягкой драпировкой",
      "Юбка миди или струящиеся брюки",
      "Кардиган тонкой вязки или лёгкий жакет",
      "Балетки, мюли или изящные босоножки"
    ],
    makeup: "Сияющая кожа, персиковый румянец, тушь и помада оттенка розового дерева.",
    hair: "Мягкие волны или полусобранная укладка с прядями у лица.",
    accents: ["Жемчуг или тонкая цепочка", "Небольшой клатч", "Лёгкий цветочный или пудровый аромат"],
    tip: "Оставьте один романтичный акцент — кружево, бант или жемчуг — чтобы образ оставался современным."
  },
  urbanMinimal: {
    id: "urbanMinimal",
    title: "Городской минимализм",
    tagline: "Чистый силуэт для ритма большого города",
    copy: "Лаконичный образ для встреч, работы и повседневных маршрутов. Он собирается быстро и выглядит собранно даже в движении.",
    palette: ["#F7F7F5", "#C9CDD1", "#5C646C", "#1C1F22"],
    outfit: [
      "Белая или графитовая рубашка свободного кроя",
      "Прямые джинсы или брюки со стрелками",
      "Удлинённый жакет или тренч",
      "Минималистичные кеды или ботильоны"
    ],
    makeup: "Лёгкий тон, гель для бровей, тушь и прозрачный блеск. Макияж почти незаметен, но лицо выглядит свежим.",
    hair: "Прямые волосы, низкий хвост или гладкая укладка за уши.",
    accents: ["Сумка-тоут", "Серебряные или стальные украшения", "Очки в тонкой оправе"],
    tip: "Соберите образ в трёх цветах максимум — так минимализм выглядит особенно чисто."
  },
  eveningGlow: {
    id: "eveningGlow",
    title: "Вечернее сияние",
    tagline: "Свет, глубина и праздничное настроение",
    copy: "Образ для выхода, торжества и вечера, когда хочется выглядеть ярко, но благородно. Здесь работают блеск ткани, выразительный макияж и точный акцент.",
    palette: ["#F3E6D4", "#C9A36A", "#7A2E3A", "#1A1412"],
    outfit: [
      "Платье-комбинация, атласная блуза или костюм с мягким блеском",
      "Юбка миди или широкие вечерние брюки",
      "Накидка, жакет или лёгкое пальто",
      "Босоножки на каблуке или лаковые лодочки"
    ],
    makeup: "Сияющий тон, выразительные глаза или насыщенные губы, хайлайтер на скулах.",
    hair: "Объёмная укладка, голливудские волны или высокий гладкий пучок.",
    accents: ["Серьги-капли", "Клатч", "Тонкий браслет или кольцо с камнем"],
    tip: "Выберите один главный акцент: либо губы, либо глаза, либо украшение. Так вечерний образ остаётся цельным."
  },
  freeSpirit: {
    id: "freeSpirit",
    title: "Свободный дух",
    tagline: "Лёгкость, воздух и естественная красота",
    copy: "Образ для прогулок, выходных и дней без жёсткого дресс-кода. Он выглядит живо за счёт свободного кроя, натуральных тканей и мягкой небрежности.",
    palette: ["#F3EDE2", "#CDB892", "#7E8B6A", "#4A4036"],
    outfit: [
      "Льняная рубашка или свободный топ",
      "Широкие брюки, джинсы или юбка в пол",
      "Лёгкий жакет, жилет или накидка",
      "Сандалии, лоферы или удобные кеды"
    ],
    makeup: "Крем с лёгким тоном, румянец, бальзам для губ и немного туши.",
    hair: "Естественная текстура, небрежный пучок или волны без жёсткой фиксации.",
    accents: ["Плетёная или мягкая сумка", "Деревянные или матовые украшения", "Шарф или платок"],
    tip: "Оставьте одну вещь чуть свободнее остальных — это сохранит ощущение лёгкости."
  },
  modernClassic: {
    id: "modernClassic",
    title: "Современная классика",
    tagline: "Знакомые формы в актуальной подаче",
    copy: "Образ для деловых встреч, ужинов и случаев, где важны вкус и уместность. Классика здесь звучит свежо за счёт кроя, длины и спокойного цвета.",
    palette: ["#F6F1EA", "#B9A394", "#4E5A66", "#23201D"],
    outfit: [
      "Блуза с мягким воротником или тонкий джемпер",
      "Юбка миди, брюки со стрелками или костюм",
      "Жакет по фигуре или двубортное пальто",
      "Лодочки, лоферы или ботильоны"
    ],
    makeup: "Ровный тон, аккуратный контуринг, тушь и помада спокойного ягодного или бежевого оттенка.",
    hair: "Гладкая укладка, мягкий боб или собранные волосы с объёмом у корней.",
    accents: ["Структурированная сумка", "Серьги средней величины", "Тонкий ремень"],
    tip: "Сместите классику одной современной деталью: широкими брюками, необычной сумкой или цветом губ."
  },
  freshDaylight: {
    id: "freshDaylight",
    title: "Свежий дневной",
    tagline: "Чистота, свет и ощущение нового дня",
    copy: "Лёгкий образ для дневных встреч, бранча и тёплой погоды. Он выглядит свежо за счёт светлой палитры, открытого лица и простых форм.",
    palette: ["#FFFFFF", "#D7E4EA", "#8FB3C4", "#3E5560"],
    outfit: [
      "Белая рубашка, топ или платье-рубашка",
      "Светлые брюки, джинсы или юбка",
      "Лёгкий тренч, кардиган или джинсовая куртка",
      "Белые кеды, сандалии или лоферы"
    ],
    makeup: "Увлажняющий тон, кремовые румяна, прозрачный блеск и аккуратные брови.",
    hair: "Чистые прямые волосы, высокий хвост или мягкая укладка с пробором.",
    accents: ["Светлая сумка", "Тонкие серебряные украшения", "Солнцезащитные очки"],
    tip: "Сделайте ставку на свежую кожу и чистые линии — дневной образ не любит перегруза."
  },
  boldStatement: {
    id: "boldStatement",
    title: "Смелый акцент",
    tagline: "Характер, контраст и запоминающийся силуэт",
    copy: "Образ для тех, кто хочет быть заметным. Он строится на контрасте, сильной детали и уверенной подаче — без ощущения костюма.",
    palette: ["#F4EFEA", "#E23B4A", "#1F1A1C", "#C9A227"],
    outfit: [
      "Жакет с характером, кожаная куртка или платье с чёткой линией",
      "Прямые брюки, юбка или джинсы глубокого цвета",
      "Базовый верх, который держит акцентную вещь",
      "Ботильоны, лодочки или массивные лоферы"
    ],
    makeup: "Графичная стрелка или насыщенная помада, чёткие брови, собранный тон.",
    hair: "Гладкая укладка, высокий хвост или объём, который держит форму.",
    accents: ["Крупные серьги или кольцо", "Сумка необычной формы", "Яркий шарф или ремень"],
    tip: "Оставьте одну сильную деталь и поддержите её спокойной базой — так смелость выглядит дорого."
  }
};

const QUESTIONS = [
  {
    kicker: "Событие",
    title: "Для какого случая собираем образ?",
    hint: "От этого зависит степень нарядности и настроение комплекта.",
    options: [
      { title: "Свидание или ужин", text: "Хочется выглядеть тепло и особенно", scores: { softRomance: 3, eveningGlow: 2, quietLuxury: 1 } },
      { title: "Работа или встреча", text: "Нужен собранный и уместный вид", scores: { modernClassic: 3, urbanMinimal: 2, quietLuxury: 2 } },
      { title: "Вечеринка или выход", text: "Можно добавить блеск и характер", scores: { eveningGlow: 3, boldStatement: 2 } },
      { title: "Прогулка или выходной", text: "Важны лёгкость и комфорт", scores: { freeSpirit: 3, freshDaylight: 2, urbanMinimal: 1 } },
      { title: "Торжество", text: "Особый день и более нарядная подача", scores: { eveningGlow: 3, modernClassic: 2, quietLuxury: 1 } }
    ]
  },
  {
    kicker: "Настроение",
    title: "Какое настроение должен передавать образ?",
    hint: "Выберите ощущение, которое хотите оставить о себе.",
    options: [
      { title: "Спокойствие и собранность", text: "Ничего лишнего, всё на своих местах", scores: { quietLuxury: 3, urbanMinimal: 2, modernClassic: 2 } },
      { title: "Нежность и тепло", text: "Мягкость, свет и женственность", scores: { softRomance: 3, freshDaylight: 1 } },
      { title: "Смелость и заметность", text: "Хочется запомниться", scores: { boldStatement: 3, eveningGlow: 2 } },
      { title: "Лёгкость и свобода", text: "Образ должен дышать и двигаться", scores: { freeSpirit: 3, freshDaylight: 2 } }
    ]
  },
  {
    kicker: "Стиль",
    title: "Какой стиль вам ближе всего?",
    hint: "Ориентируйтесь на то, в чём вы чувствуете себя собой.",
    options: [
      { title: "Минимализм", text: "Чистые линии и спокойная база", scores: { urbanMinimal: 3, quietLuxury: 2 } },
      { title: "Классика", text: "Проверенные формы и хороший крой", scores: { modernClassic: 3, quietLuxury: 1 } },
      { title: "Романтика", text: "Мягкие ткани и женственные детали", scores: { softRomance: 3 } },
      { title: "Casual", text: "Удобно, современно, без усилия", scores: { freeSpirit: 2, freshDaylight: 2, urbanMinimal: 1 } },
      { title: "Гламур", text: "Блеск, выразительность и вечерняя подача", scores: { eveningGlow: 3, boldStatement: 1 } }
    ]
  },
  {
    kicker: "Палитра",
    title: "Какая цветовая гамма вам ближе?",
    hint: "Цвет задаёт характер образа сильнее, чем кажется.",
    options: [
      { title: "Нейтральная", text: "Беж, серый, чёрный, слоновая кость", scores: { quietLuxury: 3, urbanMinimal: 2, modernClassic: 1 } },
      { title: "Пастельная", text: "Пудра, персик, мягкий розовый", scores: { softRomance: 3, freshDaylight: 1 } },
      { title: "Тёплая", text: "Терракота, шоколад, золото, песок", scores: { freeSpirit: 2, eveningGlow: 2, quietLuxury: 1 } },
      { title: "Контрастная", text: "Чёрный и один сильный акцент", scores: { boldStatement: 3, eveningGlow: 1 } },
      { title: "Свежая", text: "Белый, голубой, зелёный, воздух", scores: { freshDaylight: 3, urbanMinimal: 1 } }
    ]
  },
  {
    kicker: "Силуэт",
    title: "Какой силуэт вам комфортнее?",
    hint: "Посадка влияет и на стиль, и на ощущение в течение дня.",
    options: [
      { title: "Прямой и чистый", text: "Ровные линии без лишнего объёма", scores: { urbanMinimal: 3, quietLuxury: 2, modernClassic: 1 } },
      { title: "Приталенный", text: "Подчёркнутая талия и собранная форма", scores: { modernClassic: 2, eveningGlow: 2, softRomance: 1 } },
      { title: "Свободный", text: "Oversize, воздух, удобство движения", scores: { freeSpirit: 3, urbanMinimal: 1 } },
      { title: "Струящийся", text: "Мягкая ткань и плавная линия", scores: { softRomance: 3, eveningGlow: 1, quietLuxury: 1 } }
    ]
  },
  {
    kicker: "Макияж",
    title: "Какой макияж вы предпочитаете?",
    hint: "Выберите привычный или желаемый вариант для этого образа.",
    options: [
      { title: "Почти без макияжа", text: "Ухоженная кожа и естественный вид", scores: { freeSpirit: 2, freshDaylight: 2, quietLuxury: 1 } },
      { title: "Мягкий дневной", text: "Лёгкий тон, румянец, тушь", scores: { modernClassic: 2, urbanMinimal: 2, freshDaylight: 1 } },
      { title: "Акцент на губы", text: "Спокойные глаза и выразительный цвет", scores: { eveningGlow: 2, boldStatement: 2, modernClassic: 1 } },
      { title: "Акцент на глаза", text: "Стрелка, дымка или выразительные ресницы", scores: { boldStatement: 2, eveningGlow: 2 } },
      { title: "Сияющий вечерний", text: "Свет на коже и праздничный финиш", scores: { eveningGlow: 3, softRomance: 1 } }
    ]
  },
  {
    kicker: "Детали",
    title: "Что для вас важнее всего в образе?",
    hint: "Последний вопрос помогает точнее собрать рекомендацию.",
    options: [
      { title: "Комфорт", text: "Чтобы в образе было легко весь день", scores: { freeSpirit: 3, freshDaylight: 2, urbanMinimal: 1 } },
      { title: "Элегантность", text: "Чтобы выглядеть дорого и уместно", scores: { quietLuxury: 3, modernClassic: 2 } },
      { title: "Индивидуальность", text: "Чтобы образ отражал характер", scores: { boldStatement: 3, freeSpirit: 1 } },
      { title: "Эффект", text: "Чтобы образ производил впечатление", scores: { eveningGlow: 3, boldStatement: 2, softRomance: 1 } }
    ]
  }
];

const state = {
  screen: "intro",
  step: 0,
  answers: []
};

const screens = {
  intro: document.querySelector('[data-screen="intro"]'),
  quiz: document.querySelector('[data-screen="quiz"]'),
  result: document.querySelector('[data-screen="result"]')
};

const els = {
  progress: document.getElementById("progress"),
  progressFill: document.getElementById("progress-fill"),
  progressLabel: document.getElementById("progress-label"),
  kicker: document.getElementById("question-kicker"),
  title: document.getElementById("question-title"),
  hint: document.getElementById("question-hint"),
  options: document.getElementById("options"),
  back: document.querySelector('[data-action="back"]'),
  resultTitle: document.getElementById("result-title"),
  resultTagline: document.getElementById("result-tagline"),
  resultCopy: document.getElementById("result-copy"),
  resultPalette: document.getElementById("result-palette"),
  resultOutfit: document.getElementById("result-outfit"),
  resultMakeup: document.getElementById("result-makeup"),
  resultHair: document.getElementById("result-hair"),
  resultAccents: document.getElementById("result-accents"),
  resultTip: document.getElementById("result-tip"),
  copyStatus: document.getElementById("copy-status")
};

function showScreen(name) {
  state.screen = name;
  Object.entries(screens).forEach(([key, node]) => {
    const active = key === name;
    node.hidden = !active;
    node.classList.toggle("is-active", active);
  });
  window.scrollTo({ top: 0, behavior: "auto" });
}

function startQuiz() {
  state.step = 0;
  state.answers = [];
  els.copyStatus.textContent = "";
  const fallback = document.getElementById("copy-fallback");
  if (fallback) fallback.hidden = true;
  renderQuestion();
  showScreen("quiz");
}

function renderQuestion() {
  const question = QUESTIONS[state.step];
  const total = QUESTIONS.length;
  const current = state.step + 1;
  const selected = state.answers[state.step];

  els.kicker.textContent = question.kicker;
  els.title.textContent = question.title;
  els.hint.textContent = question.hint;
  els.progressLabel.textContent = `Вопрос ${current} из ${total}`;
  els.progress.setAttribute("aria-valuenow", String(current));
  els.progress.setAttribute("aria-valuemax", String(total));
  els.progressFill.style.width = `${(current / total) * 100}%`;
  els.back.disabled = false;
  els.back.textContent = state.step === 0 ? "К началу" : "Назад";
  els.back.setAttribute(
    "aria-label",
    state.step === 0 ? "Вернуться к началу" : "Вернуться к предыдущему вопросу"
  );
  window.scrollTo({ top: 0, behavior: "auto" });

  els.options.innerHTML = "";
  question.options.forEach((option, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "option";
    button.setAttribute("role", "option");
    button.setAttribute("aria-selected", selected === index ? "true" : "false");
    if (selected === index) button.classList.add("is-selected");
    button.innerHTML = `<span class="option-title">${option.title}</span><span class="option-text">${option.text}</span>`;
    button.addEventListener("click", () => chooseOption(index));
    els.options.appendChild(button);
  });
}

function chooseOption(index) {
  state.answers[state.step] = index;
  if (state.step < QUESTIONS.length - 1) {
    state.step += 1;
    renderQuestion();
    return;
  }
  renderResult();
  showScreen("result");
}

function goBack() {
  if (state.step === 0) {
    showScreen("intro");
    return;
  }
  state.step -= 1;
  renderQuestion();
}

function calculateLook() {
  const scores = Object.fromEntries(Object.keys(LOOKS).map((id) => [id, 0]));

  state.answers.forEach((answerIndex, questionIndex) => {
    const option = QUESTIONS[questionIndex].options[answerIndex];
    Object.entries(option.scores).forEach(([lookId, value]) => {
      scores[lookId] += value;
    });
  });

  return Object.entries(scores).sort((a, b) => b[1] - a[1])[0][0];
}

function fillList(node, items) {
  node.innerHTML = items.map((item) => `<li>${item}</li>`).join("");
}

function renderResult() {
  const look = LOOKS[calculateLook()];

  els.resultTitle.textContent = look.title;
  els.resultTagline.textContent = look.tagline;
  els.resultCopy.textContent = look.copy;
  els.resultMakeup.textContent = look.makeup;
  els.resultHair.textContent = look.hair;
  els.resultTip.textContent = look.tip;
  fillList(els.resultOutfit, look.outfit);
  fillList(els.resultAccents, look.accents);

  els.resultPalette.innerHTML = look.palette
    .map((color) => `<span class="swatch" style="background:${color}" title="${color}"></span>`)
    .join("");
}

function buildResultText() {
  const look = LOOKS[calculateLook()];
  return [
    `Идеальный образ: ${look.title}`,
    look.tagline,
    look.copy,
    "",
    "Одежда:",
    ...look.outfit.map((item) => `• ${item}`),
    "",
    `Макияж: ${look.makeup}`,
    `Причёска: ${look.hair}`,
    "",
    "Акценты:",
    ...look.accents.map((item) => `• ${item}`),
    "",
    look.tip
  ].join("\n");
}

function copyWithTextarea(text) {
  const area = document.createElement("textarea");
  area.value = text;
  area.setAttribute("readonly", "");
  area.style.position = "fixed";
  area.style.top = "0";
  area.style.left = "-9999px";
  document.body.appendChild(area);
  area.select();
  const copied = document.execCommand("copy");
  document.body.removeChild(area);
  return copied;
}

async function copyResult() {
  const text = buildResultText();
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
    } else if (!copyWithTextarea(text)) {
      throw new Error("copy failed");
    }
    els.copyStatus.textContent = "Результат скопирован.";
  } catch (error) {
    if (copyWithTextarea(text)) {
      els.copyStatus.textContent = "Результат скопирован.";
      return;
    }
    els.copyStatus.textContent = "Не удалось скопировать автоматически. Текст результата можно выделить ниже.";
    let fallback = document.getElementById("copy-fallback");
    if (!fallback) {
      fallback = document.createElement("textarea");
      fallback.id = "copy-fallback";
      fallback.className = "copy-fallback";
      fallback.readOnly = true;
      els.copyStatus.insertAdjacentElement("afterend", fallback);
    }
    fallback.value = text;
    fallback.hidden = false;
  }
}

document.querySelector('[data-action="start"]').addEventListener("click", startQuiz);
document.querySelector('[data-action="restart"]').addEventListener("click", startQuiz);
document.querySelector('[data-action="copy"]').addEventListener("click", copyResult);
els.back.addEventListener("click", goBack);

showScreen("intro");
