import { WORDS, AppCtx, makeT, target, speak } from './data.js';
import { StatusBar } from './ui.jsx';
import { Welcome, Placement, Goal, Home, Words, Category, Games, Summary, AdBreak, PremiumSheet } from './screens.jsx';
import { Learn } from './learn.jsx';
import { SwipeCards, Quiz, Pairs, SpeedSort, Rescue } from './games.jsx';
import { DuelHub, Duel } from './duel.jsx';

const { useState, useRef, useCallback } = React;

const GAME_ROUTES = ['learn', 'game-swipe', 'game-quiz', 'game-pairs', 'game-sort', 'rescue'];

const GUIDE = [
  { h: 'Onboarding', items: [
    { label: 'Start (pick direction)', r: 'welcome' },
    { label: 'Placement', r: 'placement' },
    { label: 'Daily goal + Spanish variant', r: 'goal' },
  ] },
  { h: 'Core', items: [
    { label: 'Home', r: 'home' },
    { label: '1 · Words by topic', r: 'words' },
    { label: '1 · Picture grid (Home)', r: 'category', p: { cat: 'home' } },
    { label: '1 · Learn new words (Home)', r: 'learn', p: { cat: 'home' } },
    { label: 'Play hub', r: 'games' },
  ] },
  { h: 'Games (playable)', items: [
    { label: '2 · Swipe Cards', r: 'game-swipe' },
    { label: '3 · Quiz + picture questions', r: 'game-quiz' },
    { label: '4 · Speed Sort', r: 'game-sort' },
    { label: '5 · Match the Pairs', r: 'game-pairs' },
    { label: '6 · Rescue round', r: 'rescue' },
  ] },
  { h: 'Compete', items: [
    { label: '7 · Duel: pick opponent', r: 'duel-hub' },
    { label: '7 · Duel vs AI (free)', r: 'duel', p: { mode: 'ai', level: 'match' } },
  ] },
  { h: 'After a session', items: [
    { label: 'Session summary', r: 'summary' },
    { label: 'Ad break', r: 'ad' },
    { label: '8 · Premium (one-time)', r: '__premium' },
  ] },
];

const freshWords = () => WORDS.map((w) => ({ ...w }));

function App() {
  const [lang, setLang] = useState('en');
  const [accent, setAccent] = useState('a');
  const [route, setRoute] = useState({ name: 'welcome' });
  const [words, setWords] = useState(freshWords);
  const [goal, setGoal] = useState(12);
  const [today, setToday] = useState(7);
  const [placeLevel, setPlaceLevel] = useState(1);
  const [session, setSession] = useState(null);
  const [premium, setPremium] = useState(false);
  const [prOpen, setPrOpen] = useState(false);
  const [toastMsg, setToastMsg] = useState(null);
  const [navKey, setNavKey] = useState(0);
  const wordsRef = useRef(words);
  wordsRef.current = words;
  const toastTimer = useRef(null);
  const t = makeT(lang);

  const toast = useCallback((m) => {
    setToastMsg(m);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToastMsg(null), 2600);
  }, []);
  const newSession = (kind) => ({
    kind, answers: 0, correct: 0, best: 0, points: 0, touched: [],
    start: Object.fromEntries(wordsRef.current.map((w) => [w.id, w.s])),
  });
  const go = useCallback((name, params) => {
    if (GAME_ROUTES.includes(name)) setSession(newSession(name));
    setRoute({ name, ...(params || {}) });
    setNavKey((k) => k + 1);
    setPrOpen(false);
  }, []);
  // Spaced repetition stand-in: right answers strengthen a word, misses weaken it (and bring it back sooner).
  const answer = useCallback((id, ok) => {
    setWords((ws) => ws.map((w) => (w.id === id ? { ...w, s: ok ? Math.min(100, w.s + 16) : Math.max(5, w.s - 10) } : w)));
    setSession((s) => s && {
      ...s,
      answers: s.answers + 1,
      correct: s.correct + (ok ? 1 : 0),
      touched: s.touched.includes(id) ? s.touched : s.touched.concat(id),
    });
    setToday((x) => x + 1);
  }, []);
  const reportCombo = useCallback((c, pts) => {
    setSession((s) => s && { ...s, best: Math.max(s.best, c), points: s.points + pts });
  }, []);
  // Finishing a Learn lesson: new words join the review queue (stronger if the quick check went well).
  const learnWords = useCallback((results) => {
    setWords((ws) => ws.map((w) => (w.id in results ? { ...w, isNew: false, s: results[w.id] ? 45 : 30 } : w)));
  }, []);
  const reviveWords = useCallback((ids) => {
    setWords((ws) => ws.map((w) => (ids.includes(w.id) ? { ...w, s: Math.max(w.s, 72) } : w)));
  }, []);
  const finish = useCallback(() => {
    setRoute({ name: 'summary' });
    setNavKey((k) => k + 1);
  }, []);
  const speakWord = useCallback((w, rate) => {
    const code = lang === 'en' ? (accent === 'b' ? 'es-ES' : 'es-MX') : accent === 'b' ? 'en-GB' : 'en-US';
    return speak(target(w, lang, accent), code, rate);
  }, [lang, accent]);

  const jump = (r, p) => {
    if (r === '__premium') { setPrOpen(true); return; }
    if (r === 'summary' && !session) {
      const s = newSession('demo');
      const ids = ['chicken', 'window', 'chair', 'key'];
      s.touched = ids; s.answers = 9; s.correct = 8; s.best = 6; s.points = 140;
      setWords((ws) => ws.map((w) => (ids.includes(w.id) ? { ...w, s: Math.min(100, w.s + 24) } : w)));
      setSession(s);
    }
    if ((r === 'rescue' && words.filter((w) => !w.isNew && w.s < 35).length < 3) || (r === 'learn' && !words.some((w) => w.isNew && w.cat === (p && p.cat)))) {
      const f = freshWords();
      wordsRef.current = f;
      setWords(f);
    }
    go(r, p);
  };
  const reset = () => {
    setWords(freshWords());
    setSession(null);
    setPremium(false);
    setToday(7);
    go('welcome');
  };

  const ctx = {
    lang, setLang, accent, setAccent, t, route, go, words: words.filter((w) => !w.isNew), allWords: words, learnWords, answer, reportCombo, finish, session,
    goal, setGoal, today, streak: 12, reviveWords, placeLevel, setPlaceLevel,
    premium, setPremium, openPremium: () => setPrOpen(true), toast, speakWord,
  };
  const screens = {
    welcome: Welcome, placement: Placement, goal: Goal, home: Home, words: Words, category: Category, games: Games,
    learn: Learn, 'game-swipe': SwipeCards, 'game-quiz': Quiz, 'game-pairs': Pairs, 'game-sort': SpeedSort, rescue: Rescue,
    summary: Summary, ad: AdBreak, 'duel-hub': DuelHub, duel: Duel,
  };
  const Screen = screens[route.name] || Home;
  const isOn = (it) => route.name === it.r && (!it.p || !it.p.cat || it.p.cat === route.cat) && (!it.p || !it.p.mode || it.p.mode === route.mode);

  return (
    <AppCtx.Provider value={ctx}>
      <div className="stage">
        <aside className="guide">
          <h1 className="fred"><span className="mark" style={{ width: 34, height: 34, fontSize: 17 }}>b</span>brote</h1>
          <p className="lead">Clickable prototype of the EN↔ES vocab app, rebuilt around the 8 kept features. Tap through the phone, or jump to any screen here. Sample of 45 words (12 still new, to learn).</p>
          <div className="col" style={{ gap: 6 }}>
            <span className="eyebrow">Learner (UI language)</span>
            <div className="seg">
              <button className={lang === 'en' ? 'on' : ''} onClick={() => setLang('en')}>English speaker</button>
              <button className={lang === 'es' ? 'on' : ''} onClick={() => setLang('es')}>Hispanohablante</button>
            </div>
          </div>
          {GUIDE.map((g) => (
            <div key={g.h} className="guide-group">
              <h4>{g.h}</h4>
              {g.items.map((it) => (
                <button key={it.label} className={`guide-link ${isOn(it) ? 'on' : ''}`} onClick={() => jump(it.r, it.p)}>{it.label}</button>
              ))}
            </div>
          ))}
          <div className="row" style={{ gap: 12, flexWrap: 'wrap' }}>
            <button className="link" onClick={reset}>Reset demo</button>
            <button className="link" onClick={() => setPremium((p) => !p)}>{premium ? 'Premium on · turn off' : 'Premium off · turn on'}</button>
          </div>
          <p className="note">Numbers match the kept-features list. Mocked: accounts, real opponents, payments, ads, share sheet, AI voices. Pictures are emoji stand-ins for real illustrations. Audio uses the browser’s speech voices when available.</p>
        </aside>
        <div className="phone">
          <div className="screen" lang={lang}>
            <StatusBar />
            <Screen key={route.name + navKey} />
            {prOpen && <PremiumSheet onClose={() => setPrOpen(false)} />}
            {toastMsg && <div className="toast" key={toastMsg}>{toastMsg}</div>}
          </div>
        </div>
      </div>
    </AppCtx.Provider>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
