// ─── Vocabulary Data (Frequency-prioritized from 10yr Eiken data) ────────────
export const VOCAB_DATA = {
  grade3: [
    { id: 1, word: 'answer', meaning: '答える / 答え', phrase: 'Can you answer my question?' },
    { id: 2, word: 'borrow', meaning: '借りる', phrase: 'May I borrow your pen?' },
    { id: 3, word: 'careful', meaning: '注意深い', phrase: 'Be careful when you cross the street.' },
    { id: 4, word: 'decide', meaning: '決める', phrase: 'I need to decide what to study.' },
    { id: 5, word: 'enjoy', meaning: '楽しむ', phrase: 'I enjoy listening to music.' },
    { id: 6, word: 'forget', meaning: '忘れる', phrase: "Don't forget your homework." },
    { id: 7, word: 'guess', meaning: '推測する', phrase: 'Can you guess the answer?' },
    { id: 8, word: 'happen', meaning: '起こる', phrase: 'What happened yesterday?' },
    { id: 9, word: 'invite', meaning: '招待する', phrase: 'She invited me to her party.' },
    { id: 10, word: 'join', meaning: '参加する', phrase: 'Would you like to join our club?' },
  ],
  pre2: [
    { id: 11, word: 'accomplish', meaning: '達成する', phrase: 'She accomplished all her goals.' },
    { id: 12, word: 'behavior', meaning: '行動、振る舞い', phrase: 'His behavior surprised everyone.' },
    { id: 13, word: 'concentrate', meaning: '集中する', phrase: 'Please concentrate on your work.' },
    { id: 14, word: 'demonstrate', meaning: '実演する', phrase: 'He demonstrated how to use the tool.' },
    { id: 15, word: 'efficient', meaning: '効率的な', phrase: 'This is a very efficient method.' },
    { id: 16, word: 'frustrate', meaning: '不満にさせる', phrase: 'The delay frustrated the passengers.' },
    { id: 17, word: 'generous', meaning: '寛大な', phrase: 'He is always generous with his time.' },
    { id: 18, word: 'hesitate', meaning: '躊躇する', phrase: "Don't hesitate to ask for help." },
    { id: 19, word: 'illustrate', meaning: '説明する / 図示する', phrase: 'The graph illustrates the trend.' },
    { id: 20, word: 'justify', meaning: '正当化する', phrase: 'Can you justify your decision?' },
  ],
  pre2plus: [
    { id: 21, word: 'abolish', meaning: '廃止する', phrase: 'The law was abolished last year.' },
    { id: 22, word: 'ambiguous', meaning: 'あいまいな', phrase: 'The instructions were ambiguous.' },
    { id: 23, word: 'contradict', meaning: '矛盾する', phrase: 'His actions contradict his words.' },
    { id: 24, word: 'dedicate', meaning: '捧げる', phrase: 'She dedicated her life to research.' },
    { id: 25, word: 'eloquent', meaning: '雄弁な', phrase: 'He gave an eloquent speech.' },
    { id: 26, word: 'fluctuate', meaning: '変動する', phrase: 'Prices fluctuate with the market.' },
    { id: 27, word: 'guarantee', meaning: '保証する', phrase: 'I cannot guarantee the results.' },
    { id: 28, word: 'hypothesis', meaning: '仮説', phrase: 'The hypothesis was proven correct.' },
    { id: 29, word: 'implication', meaning: '含意、影響', phrase: 'The implications are far-reaching.' },
    { id: 30, word: 'legitimate', meaning: '正当な', phrase: 'Is this a legitimate business?' },
  ],
  grade2: [
    { id: 31, word: 'acquiesce', meaning: '黙認する', phrase: 'He acquiesced to the demands.' },
    { id: 32, word: 'benevolent', meaning: '慈悲深い', phrase: 'A benevolent leader cares for all.' },
    { id: 33, word: 'circumvent', meaning: '回避する', phrase: 'They tried to circumvent the law.' },
    { id: 34, word: 'disparate', meaning: '全く異なる', phrase: 'The two groups held disparate views.' },
    { id: 35, word: 'exacerbate', meaning: '悪化させる', phrase: 'Stress can exacerbate the condition.' },
    { id: 36, word: 'formidable', meaning: '手ごわい、すごい', phrase: 'She is a formidable opponent.' },
    { id: 37, word: 'gregarious', meaning: '社交的な', phrase: 'He is known for being gregarious.' },
    { id: 38, word: 'haphazard', meaning: '行き当たりばったりの', phrase: 'The work was done in a haphazard way.' },
    { id: 39, word: 'inevitable', meaning: '避けられない', phrase: 'Change is inevitable.' },
    { id: 40, word: 'jeopardize', meaning: '危険にさらす', phrase: "Don't jeopardize your career." },
  ],
};

export const GRADE_INFO = {
  grade3:   { label: 'Grade 3',  jp: '3級',    color: '#4CAF50', emoji: '🌱' },
  pre2:     { label: 'Pre-2',    jp: '準2級',   color: '#2196F3', emoji: '📘' },
  pre2plus: { label: 'Pre-2+',   jp: '準2級+',  color: '#9C27B0', emoji: '⚡' },
  grade2:   { label: 'Grade 2',  jp: '2級',     color: '#FF5722', emoji: '🏆' },
};

export const OREN_STATES = [
  { level: 0, name: 'Sprout',      emoji: '🌱',   label: '芽生え',           xpNeeded: 0 },
  { level: 1, name: 'Baby Orange', emoji: '🟠',   label: 'オレンジの赤ちゃん', xpNeeded: 50 },
  { level: 2, name: 'Growing',     emoji: '🍊',   label: '成長中',           xpNeeded: 150 },
  { level: 3, name: 'Bright',      emoji: '✨🍊', label: '輝き',             xpNeeded: 300 },
  { level: 4, name: 'King Oren',   emoji: '👑🍊', label: '王様オレン',        xpNeeded: 500 },
];

export function shuffle(arr) {
  return [...arr].sort(() => Math.random() - 0.5);
}

export function getWrongOptions(correct, allWords, count = 3) {
  const others = allWords.filter((w) => w.word !== correct.word);
  return shuffle(others).slice(0, count).map((w) => w.meaning);
}
