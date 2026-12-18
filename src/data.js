// Sample word list, UI strings and shared helpers for the prototype.
// `pic` is a stand-in picture (emoji) until real illustrations exist; words without one show as text cards.
// `esB` is the Spain variant when it differs from Latin America. `alikeEs` / `alikeEn` are look-alike wrong answers for the quiz.

const W = (id, en, es, cat, pic, s, alikeEs, alikeEn, esB) => ({ id, en, es, cat, pic, s, alikeEs: alikeEs || [], alikeEn: alikeEn || [], esB });

export const WORDS = [
  // Home
  W('house', 'house', 'la casa', 'home', '🏠', 88, ['la cosa', 'la cara', 'la caja'], ['horse', 'mouse', 'hose']),
  W('door', 'door', 'la puerta', 'home', '🚪', 74, ['el puerto', 'la huerta', 'la puesta'], ['floor', 'deer', 'dove']),
  W('window', 'window', 'la ventana', 'home', '🪟', 26, ['la ventaja', 'la semana', 'la mañana'], ['widow', 'winter', 'wind']),
  W('bed', 'bed', 'la cama', 'home', '🛏️', 96, ['la cara', 'la calma', 'la rama'], ['bad', 'bud', 'red']),
  W('chair', 'chair', 'la silla', 'home', '🪑', 62, ['la villa', 'la milla', 'la olla'], ['hair', 'chain', 'cheer']),
  W('table', 'table', 'la mesa', 'home', null, 40, ['la misa', 'la masa', 'la meta'], ['cable', 'label', 'tablet']),
  W('sofa', 'sofa', 'el sofá', 'home', '🛋️', 55, ['la sopa', 'el sobre', 'la soga'], ['soda', 'soft', 'solar']),
  W('clock', 'clock', 'el reloj', 'home', '🕰️', 30, ['el rojo', 'el relato', 'la reja'], ['lock', 'cloak', 'block']),
  W('light', 'light', 'la luz', 'home', '💡', 81, ['la cruz', 'la voz', 'la nuez'], ['night', 'right', 'fight']),
  W('mirror', 'mirror', 'el espejo', 'home', '🪞', 22, ['el consejo', 'el viejo', 'el espacio'], ['minor', 'error', 'mirage']),
  W('key', 'key', 'la llave', 'home', '🔑', 58, ['la clave', 'la nave', 'la lluvia'], ['knee', 'tea', 'keep']),
  // Food
  W('apple', 'apple', 'la manzana', 'food', '🍎', 92, ['la mañana', 'la ventana', 'la campana'], ['maple', 'ample', 'angle']),
  W('bread', 'bread', 'el pan', 'food', '🍞', 86, ['el plan', 'el par', 'el pie'], ['bead', 'break', 'brand']),
  W('water', 'water', 'el agua', 'food', '💧', 95, ['el águila', 'la guía', 'el aula'], ['waiter', 'wafer', 'winter']),
  W('cheese', 'cheese', 'el queso', 'food', '🧀', 20, ['el hueso', 'el beso', 'el peso'], ['chess', 'choose', 'geese']),
  W('chicken', 'chicken', 'el pollo', 'food', '🍗', 64, ['el polvo', 'el bollo', 'el pelo'], ['kitchen', 'chick', 'thicken']),
  W('coffee', 'coffee', 'el café', 'food', '☕', 78, ['la calle', 'el cable', 'el cofre'], ['toffee', 'copy', 'office']),
  W('egg', 'egg', 'el huevo', 'food', '🥚', 47, ['el hueso', 'el humo', 'la cueva'], ['leg', 'beg', 'edge']),
  W('milk', 'milk', 'la leche', 'food', '🥛', 70, ['la noche', 'el coche', 'la lechuga'], ['mild', 'silk', 'mill']),
  // Travel
  W('ticket', 'ticket', 'el boleto', 'travel', '🎫', 68, ['el bolso', 'el voto', 'el bote'], ['tickle', 'thicket', 'pocket'], 'el billete'),
  W('suitcase', 'suitcase', 'la maleta', 'travel', '🧳', 18, ['la meta', 'la galleta', 'la paleta'], ['staircase', 'showcase', 'suit']),
  W('passport', 'passport', 'el pasaporte', 'travel', '🛂', 44, ['el pasatiempo', 'el transporte', 'el paso'], ['password', 'passage', 'airport']),
  W('beach', 'beach', 'la playa', 'travel', '🏖️', 90, ['la plaza', 'la plata', 'la pala'], ['bench', 'peach', 'bleach']),
  W('train', 'train', 'el tren', 'travel', '🚆', 31, ['el trono', 'el trigo', 'el truco'], ['rain', 'brain', 'trail']),
  W('plane', 'plane', 'el avión', 'travel', '✈️', 83, ['el camión', 'la avispa', 'el anillo'], ['plant', 'planet', 'lane']),
  W('car', 'car', 'el carro', 'travel', '🚗', 76, ['el barro', 'el cerro', 'el jarro'], ['card', 'cart', 'core'], 'el coche'),
  W('map', 'map', 'el mapa', 'travel', '🗺️', 52, ['el papa', 'la capa', 'la mesa'], ['mop', 'cap', 'mat']),
  // Everyday verbs (no pictures: shows how text-only words look)
  W('eat', 'to eat', 'comer', 'verbs', null, 90, ['correr', 'coser', 'comprar'], ['to beat', 'to heat', 'to sit']),
  W('sleep', 'to sleep', 'dormir', 'verbs', null, 66, ['dominar', 'durar', 'morir'], ['to slip', 'to sweep', 'to speak']),
  W('remember', 'to remember', 'recordar', 'verbs', null, 24, ['recortar', 'regresar', 'acordar'], ['to remind', 'to resemble', 'to recommend']),
  W('open', 'to open', 'abrir', 'verbs', null, 72, ['abrigar', 'aburrir', 'subir'], ['to own', 'to oppose', 'to opt']),
  W('buy', 'to buy', 'comprar', 'verbs', null, 50, ['comparar', 'compartir', 'comer'], ['to bury', 'to be', 'to try']),
  W('need', 'to need', 'necesitar', 'verbs', null, 36, ['negociar', 'nacer', 'meditar'], ['to feed', 'to read', 'to nod']),
  // New words: not learned yet. They stay out of the games until finished in a Learn lesson.
  N('plant', 'plant', 'la planta', 'home', '🪴', ['la plata', 'la planta baja', 'la pluma'], ['plane', 'planet', 'paint']),
  N('bathtub', 'bathtub', 'la tina', 'home', '🛁', ['la tinta', 'la mina', 'la tía'], ['bath', 'bathrobe', 'tub'], 'la bañera'),
  N('picture', 'picture', 'el cuadro', 'home', '🖼️', ['el cuarto', 'el cuaderno', 'el cuadrado'], ['pitcher', 'puncture', 'mixture']),
  N('banana', 'banana', 'el plátano', 'food', '🍌', ['el plato', 'el plano', 'el plántano'], ['bandana', 'cabana', 'bonanza']),
  N('carrot', 'carrot', 'la zanahoria', 'food', '🥕', ['la zanja', 'la noria', 'la zarzamora'], ['parrot', 'carat', 'cart']),
  N('grapes', 'grapes', 'las uvas', 'food', '🍇', ['las ubres', 'las olas', 'las avas'], ['grates', 'drapes', 'gapes']),
  N('bus', 'bus', 'el autobús', 'travel', '🚌', ['el autor', 'el autógrafo', 'el abuso'], ['bush', 'buzz', 'boss']),
  N('hotel', 'hotel', 'el hotel', 'travel', '🏨', ['el hostal', 'el hotelero', 'el motel'], ['hostel', 'motel', 'total']),
  N('tent', 'tent', 'la tienda de campaña', 'travel', '⛺', ['la tienda', 'la campana', 'la tiendita'], ['tend', 'tenth', 'rent']),
  N('run', 'to run', 'correr', 'verbs', null, ['corregir', 'cortar', 'correo'], ['to rub', 'to ruin', 'to rain']),
  N('read', 'to read', 'leer', 'verbs', null, ['ver', 'llevar', 'leñar'], ['to reach', 'to ride', 'to lead']),
  N('write', 'to write', 'escribir', 'verbs', null, ['escuchar', 'escupir', 'describir'], ['to wipe', 'to wait', 'to ride']),
];

function N(id, en, es, cat, pic, alikeEs, alikeEn, esB) {
  return { ...W(id, en, es, cat, pic, 0, alikeEs, alikeEn, esB), isNew: true };
}

// Example sentences: [Spanish, English]. Shown in Learn lessons, in the language being learned with a translation.
export const EX = {
  house: ['Mi casa es pequeña.', 'My house is small.'],
  door: ['Cierra la puerta, por favor.', 'Close the door, please.'],
  window: ['Abre la ventana.', 'Open the window.'],
  bed: ['La cama es muy cómoda.', 'The bed is very comfortable.'],
  chair: ['Siéntate en la silla.', 'Sit on the chair.'],
  table: ['La comida está en la mesa.', 'The food is on the table.'],
  sofa: ['El gato duerme en el sofá.', 'The cat sleeps on the sofa.'],
  clock: ['El reloj está en la pared.', 'The clock is on the wall.'],
  light: ['Apaga la luz.', 'Turn off the light.'],
  mirror: ['Me miro en el espejo.', 'I look at myself in the mirror.'],
  key: ['¿Dónde está la llave?', 'Where is the key?'],
  apple: ['Como una manzana cada día.', 'I eat an apple every day.'],
  bread: ['Compro pan en la panadería.', 'I buy bread at the bakery.'],
  water: ['Quiero un vaso de agua.', 'I want a glass of water.'],
  cheese: ['Me gusta el queso.', 'I like cheese.'],
  chicken: ['Hoy cenamos pollo.', 'We are having chicken for dinner today.'],
  coffee: ['Un café con leche, por favor.', 'A coffee with milk, please.'],
  egg: ['Desayuno un huevo.', 'I have an egg for breakfast.'],
  milk: ['La leche está fría.', 'The milk is cold.'],
  ticket: ['Necesito un boleto de tren.', 'I need a train ticket.'],
  suitcase: ['Mi maleta es azul.', 'My suitcase is blue.'],
  passport: ['No olvides el pasaporte.', 'Don’t forget your passport.'],
  beach: ['Vamos a la playa.', 'Let’s go to the beach.'],
  train: ['El tren sale a las tres.', 'The train leaves at three.'],
  plane: ['El avión llega tarde.', 'The plane is arriving late.'],
  car: ['El carro está en la calle.', 'The car is on the street.'],
  map: ['¿Tienes un mapa de la ciudad?', 'Do you have a map of the city?'],
  eat: ['Vamos a comer a las dos.', 'We are going to eat at two.'],
  sleep: ['Quiero dormir ocho horas.', 'I want to sleep eight hours.'],
  remember: ['No recuerdo su nombre.', 'I don’t remember his name.'],
  open: ['¿Puedes abrir la puerta?', 'Can you open the door?'],
  buy: ['Voy a comprar pan.', 'I am going to buy bread.'],
  need: ['Necesito ayuda.', 'I need help.'],
  plant: ['Riego la planta cada semana.', 'I water the plant every week.'],
  bathtub: ['La tina está llena de agua.', 'The bathtub is full of water.'],
  picture: ['Hay un cuadro en la sala.', 'There is a picture in the living room.'],
  banana: ['El plátano está maduro.', 'The banana is ripe.'],
  carrot: ['Al conejo le gusta la zanahoria.', 'The rabbit likes the carrot.'],
  grapes: ['Las uvas son verdes.', 'The grapes are green.'],
  bus: ['Tomo el autobús a las ocho.', 'I take the bus at eight.'],
  hotel: ['El hotel está cerca de la playa.', 'The hotel is near the beach.'],
  tent: ['Dormimos en una tienda de campaña.', 'We sleep in a tent.'],
  run: ['Me gusta correr en el parque.', 'I like to run in the park.'],
  read: ['Leo un libro cada mes.', 'I read a book every month.'],
  write: ['Escribe tu nombre aquí.', 'Write your name here.'],
};
// [sentence in the language being learned, translation]
export const exampleOf = (w, lang, accent) => {
  const e = EX[w.id];
  if (!e) return null;
  let es = e[0];
  if (accent === 'b' && w.id === 'car') es = 'El coche está en la calle.';
  if (accent === 'b' && w.id === 'ticket') es = 'Necesito un billete de tren.';
  if (accent === 'b' && w.id === 'bathtub') es = 'La bañera está llena de agua.';
  return lang === 'en' ? [es, e[1]] : [e[1], es];
};

export const CATS = ['home', 'food', 'travel', 'verbs'];
export const SORT_CATS = ['food', 'travel', 'home'];
export const CAT_PIC = { home: '🏠', food: '🍎', travel: '✈️', verbs: '🏃' };

export const T = {
  en: {
    tagline: 'Learn the words that matter. No limits.',
    dirEn: 'I speak English', dirEnSub: 'I want to learn Spanish',
    dirEs: 'Hablo español', dirEsSub: 'Quiero aprender inglés',
    step: 'Step {n} of 3',
    placeTitle: 'Tap the Spanish words you already know',
    placeSub: 'No test, no pressure. We skip what you know.',
    placeResult0: 'Fresh start! We’ll begin with everyday basics.',
    placeResult1: 'Nice base. We’ll start you at beginner+.',
    placeResult2: 'You know a lot! We’ll fast-track you to intermediate.',
    continue: 'Continue',
    goalTitle: 'Pick a daily goal', goalSub: 'New words per day. Reviews never pile up, and you can always play more.',
    goalEasy: 'Easy', goalSteady: 'Steady', goalSerious: 'Serious', newWords: '{n} new words', mins: '~{n} min',
    variantTitle: 'Which Spanish?', variantA: 'Latin America', variantB: 'Spain',
    startLearning: 'Start learning',
    hi: 'Good afternoon',
    streak: '{n}-day streak',
    todayGoal: 'Today’s goal', reviews: '{a} of {b} words',
    danger: '{n} words you’re about to forget', dangerSub: 'Quick rescue round, about 2 minutes', rescueBtn: 'Rescue',
    quickStart: 'Pick up where you left off', categories: 'Browse words',
    home: 'Home', words: 'Words', play: 'Play', duel: 'Duel',
    cat_home: 'Home', cat_food: 'Food', cat_travel: 'Travel', cat_verbs: 'Everyday verbs',
    wordsTitle: 'Words', wordsSub: 'Learn new words by topic, with pictures. Tap any word to hear it and see how well you know it.',
    nWords: '{n} words', searchPh: 'Search in {c}', noResults: 'No words match “{q}”',
    hideTr: 'Hide translations', showTr: 'Show translations', practiseCat: 'Practise these words',
    menuTitle: '{c} options',
    hear: 'Hear it', aiVoice: 'AI voice', aiVoiceLocked: 'AI voice · Premium',
    strength: 'Memory strength', nextReview: 'Next review: {d}',
    due_now: 'in 10 minutes', due_1: 'tomorrow', due_4: 'in 4 days', due_14: 'in 2 weeks',
    lv0: 'About to forget', lv1: 'Shaky', lv2: 'Getting there', lv3: 'Strong',
    close: 'Close',
    gamesTitle: 'Play', queue: '{n} words ready to review',
    queueSub: 'Every game draws from the same review queue, weakest words first.',
    allWords: 'All words', onlyCat: 'Only: {c}', clearFilter: 'Use all words',
    g_swipe: 'Swipe Cards', g_swipeD: 'Recall the word, flip, then swipe: right if you knew it',
    g_quiz: 'Quiz', g_quizD: 'Pick the right word from look-alikes, then lock it in',
    g_pairs: 'Match the Pairs', g_pairsD: 'Link each word to its translation',
    g_sort: 'Speed Sort', g_sortD: 'Drag words into the right group, beat the clock',
    rescueCard: 'Rescue round', rescueCardD: '{n} words you’re about to forget',
    duelCard: '60-second duel', duelCardD: 'Play vs AI for free, or real people with Premium',
    unlimited: 'Unlimited. No energy, no hearts, no timers on your practice.',
    combo: 'Combo', pts: 'pts', exit: 'Exit',
    // swipe
    swipeHint: 'Say the meaning in your head, then tap to flip',
    tapFlip: 'Tap to flip', swipeAfter: 'Swipe right if you knew it, left if not',
    knew: 'Knew it', didnt: 'Didn’t know',
    comeBack: 'Comes back {d}', comeBackSoon: 'Comes back in this session',
    cardOf: '{a} / {b}',
    // quiz
    quizQ: 'What is the {lang} word for “{w}”?', quizRev: 'What does “{w}” mean?', quizPic: '{q}', picQ_en: '¿Qué es esto?', picQ_es: 'What is this?',
    langEs: 'Spanish', langEn: 'English',
    lockHint: 'Pick an answer, then slide to lock it in', slideLock: 'Slide to lock', locked: 'Locked!',
    correct: 'Correct!', wrongWas: 'It’s {w}', next: 'Next',
    // pairs
    pairsHint: 'Tap a word, then its translation. Or drag between them.',
    roundOf: 'Round {a} of {b}', time: '{n}s',
    // sort
    sortHint: 'Drag the word to its group, or tap a group',
    // rescue
    rescueTitle: 'Rescue round', rescueSub: 'Get each word right to push it back to “strong”',
    rescuePairs: 'Last step: match them all',
    // summary
    sumTitle: 'Nice session!', sumRescue: 'Words rescued!',
    sumPractised: 'Words practised', sumAccuracy: 'Accuracy', sumCombo: 'Best combo', sumPoints: 'Points',
    sumStronger: 'Words getting stronger', sumNone: 'Keep playing to strengthen more words.',
    noLimits: 'No limits today. Play as long as you like.',
    playAgain: 'Play another round', backHome: 'Back to home',
    adNote: 'A light ad shows next: only between sessions, never mid-game.',
    goPremium: 'Go Premium', premiumOnce: 'one-time $9.99',
    adLabel: 'Ad', adSkip: 'Skip in {n}', adClose: 'Close ad', adPlaceholder: 'ad creative (AdMob interstitial)',
    // premium
    prTitle: 'Premium, one payment', prSub: 'No subscription, no renewals. Every game stays free and unlimited either way.',
    pr1: 'Duel real people', pr1d: 'Friends or players at your level',
    pr2: 'No ads', pr2d: 'Never see an ad break again',
    pr3: 'AI voices', pr3d: 'Natural voices for every word, both accents',
    prBuy: 'Get Premium · $9.99 once', prDemo: 'Prototype: no real payment happens.', prDone: 'Premium unlocked (demo)',
    restore: 'Restore purchase', premiumOn: 'Premium',
    // duel
    duelTitle: '60-second duel', duelSub: 'Same words for both players, one minute, highest score wins.',
    vsAi: 'vs AI', vsAiD: 'Free · a bot matched to your level, works offline',
    vsPerson: 'vs a person', vsPersonD: 'Premium · a friend or a player at your level',
    aiLevel: 'AI level', aiEasy: 'Easy', aiMatch: 'Matched', aiHard: 'Hard',
    playFriend: 'Challenge a friend', playRandom: 'Random player at my level',
    pickFriend: 'Pick a friend', premiumNeeded: 'Duels against people come with Premium',
    finding: 'Finding a player at your level…', found: '{n} accepted. Get ready…', aiReady: 'AI ready. Get ready…',
    challengeSent: 'Challenge sent to {n}…',
    duelGo: 'Go!', duelVs: 'vs', duelWin: 'You won!', duelLose: 'So close!', duelTie: 'It’s a tie!',
    rematch: 'Rematch', backDuel: 'Back to duels', shareResult: 'Share result', endEarly: 'End now',
    duelBoth: 'You just reviewed {n} words. They count in your review queue.',
    shareMock: 'Opens the Android share sheet (mock)',
    you: 'You', ai: 'AI', aiName: 'Robo ({l})',
    toastNoAudio: 'No audio voice in this browser.',
    // learn
    learnNew: 'Learn {n} new words', learnHint: 'Picture, sound and an example for each, then a quick check', allLearned: 'All words in this topic learned', newTag: 'NEW',
    nNew: '{n} new', learnTitle: 'Learn: {c}', newOf: 'New word {a} of {b}',
    gotIt: 'Got it', checkTitle: 'Quick check', whichIs: 'Which one is “{w}”?',
    learnDoneTitle: 'You learned {n} new words!', learnDoneSub: 'They’re in your review queue now. The games will bring them back before you forget them.',
    practiseNow: 'Practise them now', backTopic: 'Back to {c}',
    notLearned: 'Not learned yet', learnIt: 'Learn this topic’s new words',
    homeLearn: 'Learn new words', homeLearnSub: '{n} new words in {c}', learnBtn: 'Learn',
    allNew: 'All new words learned. More unlock as you go.',
  },
  es: {
    tagline: 'Aprende las palabras que importan. Sin límites.',
    dirEn: 'I speak English', dirEnSub: 'I want to learn Spanish',
    dirEs: 'Hablo español', dirEsSub: 'Quiero aprender inglés',
    step: 'Paso {n} de 3',
    placeTitle: 'Toca las palabras en inglés que ya conoces',
    placeSub: 'Sin examen, sin presión. Saltamos lo que ya sabes.',
    placeResult0: '¡Desde cero! Empezamos con lo básico del día a día.',
    placeResult1: 'Buena base. Empiezas en principiante+.',
    placeResult2: '¡Sabes mucho! Te llevamos directo a intermedio.',
    continue: 'Continuar',
    goalTitle: 'Elige una meta diaria', goalSub: 'Palabras nuevas por día. Los repasos nunca se acumulan y siempre puedes jugar más.',
    goalEasy: 'Fácil', goalSteady: 'Constante', goalSerious: 'Intensa', newWords: '{n} palabras nuevas', mins: '~{n} min',
    variantTitle: '¿Qué inglés?', variantA: 'Estados Unidos', variantB: 'Reino Unido',
    startLearning: 'Empezar',
    hi: 'Buenas tardes',
    streak: 'Racha de {n} días',
    todayGoal: 'Meta de hoy', reviews: '{a} de {b} palabras',
    danger: '{n} palabras que estás por olvidar', dangerSub: 'Ronda de rescate rápida, unos 2 minutos', rescueBtn: 'Rescatar',
    quickStart: 'Sigue donde lo dejaste', categories: 'Explorar palabras',
    home: 'Inicio', words: 'Palabras', play: 'Jugar', duel: 'Duelo',
    cat_home: 'Casa', cat_food: 'Comida', cat_travel: 'Viajes', cat_verbs: 'Verbos cotidianos',
    wordsTitle: 'Palabras', wordsSub: 'Aprende palabras nuevas por tema, con imágenes. Toca una palabra para oírla y ver cuánto la recuerdas.',
    nWords: '{n} palabras', searchPh: 'Buscar en {c}', noResults: 'Ninguna palabra coincide con “{q}”',
    hideTr: 'Ocultar traducciones', showTr: 'Mostrar traducciones', practiseCat: 'Practicar estas palabras',
    menuTitle: 'Opciones de {c}',
    hear: 'Escuchar', aiVoice: 'Voz IA', aiVoiceLocked: 'Voz IA · Premium',
    strength: 'Fuerza de memoria', nextReview: 'Próximo repaso: {d}',
    due_now: 'en 10 minutos', due_1: 'mañana', due_4: 'en 4 días', due_14: 'en 2 semanas',
    lv0: 'Por olvidar', lv1: 'Inestable', lv2: 'En camino', lv3: 'Fuerte',
    close: 'Cerrar',
    gamesTitle: 'Jugar', queue: '{n} palabras listas para repasar',
    queueSub: 'Todos los juegos usan la misma cola de repaso, primero las más débiles.',
    allWords: 'Todas las palabras', onlyCat: 'Solo: {c}', clearFilter: 'Usar todas',
    g_swipe: 'Tarjetas', g_swipeD: 'Recuerda, voltea y desliza: a la derecha si la sabías',
    g_quiz: 'Quiz', g_quizD: 'Elige la palabra correcta entre parecidas y fíjala',
    g_pairs: 'Une las parejas', g_pairsD: 'Une cada palabra con su traducción',
    g_sort: 'Clasifica rápido', g_sortD: 'Arrastra cada palabra a su grupo contra el reloj',
    rescueCard: 'Ronda de rescate', rescueCardD: '{n} palabras que estás por olvidar',
    duelCard: 'Duelo de 60 segundos', duelCardD: 'Gratis contra la IA, o contra personas con Premium',
    unlimited: 'Ilimitado. Sin energía, sin vidas, sin esperas.',
    combo: 'Combo', pts: 'pts', exit: 'Salir',
    swipeHint: 'Di el significado en tu cabeza y toca para voltear',
    tapFlip: 'Toca para voltear', swipeAfter: 'Desliza a la derecha si la sabías, a la izquierda si no',
    knew: 'La sabía', didnt: 'No la sabía',
    comeBack: 'Vuelve {d}', comeBackSoon: 'Vuelve en esta sesión',
    cardOf: '{a} / {b}',
    quizQ: '¿Cómo se dice “{w}” en {lang}?', quizRev: '¿Qué significa “{w}”?', quizPic: '{q}', picQ_en: '¿Qué es esto?', picQ_es: 'What is this?',
    langEs: 'español', langEn: 'inglés',
    lockHint: 'Elige una respuesta y desliza para fijarla', slideLock: 'Desliza para fijar', locked: '¡Fijada!',
    correct: '¡Correcto!', wrongWas: 'Es {w}', next: 'Siguiente',
    pairsHint: 'Toca una palabra y luego su traducción. O arrastra entre ellas.',
    roundOf: 'Ronda {a} de {b}', time: '{n}s',
    sortHint: 'Arrastra la palabra a su grupo o toca un grupo',
    rescueTitle: 'Ronda de rescate', rescueSub: 'Acierta cada palabra para volverla “fuerte”',
    rescuePairs: 'Último paso: únelas todas',
    sumTitle: '¡Buena sesión!', sumRescue: '¡Palabras rescatadas!',
    sumPractised: 'Palabras practicadas', sumAccuracy: 'Precisión', sumCombo: 'Mejor combo', sumPoints: 'Puntos',
    sumStronger: 'Palabras más fuertes', sumNone: 'Sigue jugando para reforzar más palabras.',
    noLimits: 'Sin límites hoy. Juega todo lo que quieras.',
    playAgain: 'Jugar otra ronda', backHome: 'Volver al inicio',
    adNote: 'Ahora sale un anuncio breve: solo entre sesiones, nunca a mitad de juego.',
    goPremium: 'Hazte Premium', premiumOnce: 'pago único $9.99',
    adLabel: 'Anuncio', adSkip: 'Saltar en {n}', adClose: 'Cerrar anuncio', adPlaceholder: 'anuncio (intersticial AdMob)',
    prTitle: 'Premium, un solo pago', prSub: 'Sin suscripción ni renovaciones. Todos los juegos siguen gratis e ilimitados.',
    pr1: 'Duelos con personas', pr1d: 'Amigos o jugadores de tu nivel',
    pr2: 'Sin anuncios', pr2d: 'Nunca más una pausa publicitaria',
    pr3: 'Voces IA', pr3d: 'Voces naturales para cada palabra, ambos acentos',
    prBuy: 'Obtener Premium · $9.99 una vez', prDemo: 'Prototipo: no se cobra nada.', prDone: 'Premium activado (demo)',
    restore: 'Restaurar compra', premiumOn: 'Premium',
    duelTitle: 'Duelo de 60 segundos', duelSub: 'Las mismas palabras para ambos, un minuto, gana el mejor puntaje.',
    vsAi: 'contra la IA', vsAiD: 'Gratis · un bot de tu nivel, funciona sin conexión',
    vsPerson: 'contra una persona', vsPersonD: 'Premium · un amigo o un jugador de tu nivel',
    aiLevel: 'Nivel de la IA', aiEasy: 'Fácil', aiMatch: 'Igual a mí', aiHard: 'Difícil',
    playFriend: 'Retar a un amigo', playRandom: 'Jugador al azar de mi nivel',
    pickFriend: 'Elige un amigo', premiumNeeded: 'Los duelos con personas vienen con Premium',
    finding: 'Buscando un jugador de tu nivel…', found: '{n} aceptó. Prepárate…', aiReady: 'IA lista. Prepárate…',
    challengeSent: 'Reto enviado a {n}…',
    duelGo: '¡Ya!', duelVs: 'vs', duelWin: '¡Ganaste!', duelLose: '¡Casi!', duelTie: '¡Empate!',
    rematch: 'Revancha', backDuel: 'Volver a duelos', shareResult: 'Compartir resultado', endEarly: 'Terminar',
    duelBoth: 'Acabas de repasar {n} palabras. Cuentan en tu cola de repaso.',
    shareMock: 'Abre el menú para compartir de Android (simulado)',
    you: 'Tú', ai: 'IA', aiName: 'Robo ({l})',
    toastNoAudio: 'Este navegador no tiene voz.',
    learnNew: 'Aprender {n} palabras nuevas', learnHint: 'Imagen, sonido y un ejemplo para cada una, y un repaso rápido', allLearned: 'Ya aprendiste todas las palabras de este tema', newTag: 'NUEVA',
    nNew: '{n} nuevas', learnTitle: 'Aprender: {c}', newOf: 'Palabra nueva {a} de {b}',
    gotIt: 'Entendido', checkTitle: 'Repaso rápido', whichIs: '¿Cuál es “{w}”?',
    learnDoneTitle: '¡Aprendiste {n} palabras nuevas!', learnDoneSub: 'Ya están en tu cola de repaso. Los juegos te las traerán antes de que las olvides.',
    practiseNow: 'Practicarlas ahora', backTopic: 'Volver a {c}',
    notLearned: 'Aún no aprendida', learnIt: 'Aprender las palabras nuevas del tema',
    homeLearn: 'Aprender palabras nuevas', homeLearnSub: '{n} palabras nuevas en {c}', learnBtn: 'Aprender',
    allNew: 'Aprendiste todas las nuevas. Se desbloquean más con el tiempo.',
  },
};

export const PLACEMENT = {
  en: ['hola', 'gracias', 'el agua', 'la maleta', 'el recibo', 'el ascensor', 'negociar', 'sin embargo', 'aprovechar'],
  es: ['hello', 'thank you', 'water', 'suitcase', 'receipt', 'elevator', 'to negotiate', 'nevertheless', 'to take advantage'],
};

export const FRIENDS = ['Sofía', 'Marco', 'Lucía'];
export const RANDOM_PLAYERS = ['Diego', 'Emma', 'Valentina', 'Noah', 'Camila'];

export function fmt(str, vars) {
  if (!vars) return str;
  return str.replace(/\{(\w+)\}/g, (m, k) => (vars[k] != null ? vars[k] : m));
}
export function makeT(lang) {
  return (k, vars) => fmt((T[lang] && T[lang][k]) || T.en[k] || k, vars);
}

// lang = the learner's own language ('en' learns Spanish, 'es' learns English); accent 'b' = Spain.
export const esOf = (w, accent) => (accent === 'b' && w.esB) || w.es;
export const target = (w, lang, accent) => (lang === 'en' ? esOf(w, accent) : w.en);
export const native = (w, lang, accent) => (lang === 'en' ? w.en : esOf(w, accent));

export const levelOf = (s) => (s < 35 ? 0 : s < 60 ? 1 : s < 85 ? 2 : 3);
export const dueKey = (s) => ['due_now', 'due_1', 'due_4', 'due_14'][levelOf(s)];
export const LV_COLOR = ['var(--orange)', 'var(--sun)', 'var(--teal)', 'var(--leaf)'];

export function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
// Review queue: weakest words first, with a little randomness.
export function queue(words, n) {
  const sorted = words.slice().sort((a, b) => a.s + Math.random() * 18 - (b.s + Math.random() * 18));
  return n ? sorted.slice(0, n) : sorted;
}

const bare = (s) => s.replace(/^(el|la|los|las|to)\s+/i, '').toLowerCase();
function editDistance(a, b) {
  const m = a.length, n = b.length;
  const d = Array.from({ length: m + 1 }, (_, i) => [i].concat(Array(n).fill(0)));
  for (let j = 1; j <= n; j++) d[0][j] = j;
  for (let i = 1; i <= m; i++)
    for (let j = 1; j <= n; j++)
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return d[m][n];
}
// Wrong answers that look like the right one: hand-picked look-alikes first, then the closest-spelled words in the list.
export function lookalikes(words, w, lang, accent, n = 3) {
  const right = target(w, lang, accent);
  const picked = shuffle(lang === 'en' ? w.alikeEs : w.alikeEn).slice(0, 2);
  const others = words
    .filter((x) => x.id !== w.id)
    .map((x) => target(x, lang, accent))
    .filter((s) => s !== right && !picked.includes(s))
    .map((s) => [s, editDistance(bare(s), bare(right)) - (Math.random() * 0.5)])
    .sort((a, b) => a[1] - b[1])
    .map((x) => x[0]);
  return picked.concat(others).slice(0, n);
}

export function speak(text, langCode, rate) {
  try {
    if (!('speechSynthesis' in window) || typeof SpeechSynthesisUtterance === 'undefined') return false;
    const synth = window.speechSynthesis;
    synth.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = langCode;
    u.rate = rate || 0.95;
    const voices = synth.getVoices() || [];
    const v =
      voices.find((x) => x.lang && x.lang.replace('_', '-').toLowerCase() === langCode.toLowerCase()) ||
      voices.find((x) => x.lang && x.lang.toLowerCase().startsWith(langCode.slice(0, 2)));
    if (v) u.voice = v;
    synth.speak(u);
    return true;
  } catch (e) {
    return false;
  }
}

export const AppCtx = React.createContext(null);
export const useApp = () => React.useContext(AppCtx);
