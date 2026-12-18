import { useApp, queue, shuffle, FRIENDS, RANDOM_PLAYERS } from './data.js';
import { TabBar, ComboChip, FloatPts, useFloats, useCombo } from './ui.jsx';
import { QuizRound } from './games.jsx';

const { useState, useEffect, useMemo } = React;

// How often the AI scores in a given second, by level.
const AI_RATE = { easy: 0.35, match: 0.55, hard: 0.78 };

export function DuelHub() {
  const { t, go, premium, openPremium } = useApp();
  const [level, setLevel] = useState('match');
  const [pickFriend, setPickFriend] = useState(false);
  const person = (opp) => (premium ? go('duel', { mode: 'person', opp }) : openPremium());
  return (
    <>
      <div className="topbar"><h2 style={{ fontSize: 26 }}>{t('duelTitle')}</h2></div>
      <div className="body" data-screen-label="Duel: choose opponent" style={{ paddingTop: 0 }}>
        <p className="muted sm">{t('duelSub')}</p>

        <div className="duel-mode">
          <div className="row" style={{ gap: 12 }}>
            <span className="avatar av-ai">AI</span>
            <span className="grow"><b className="fred" style={{ fontSize: 19 }}>{t('vsAi')}</b><br /><span className="muted sm">{t('vsAiD')}</span></span>
            <span className="badge free">FREE</span>
          </div>
          <span className="eyebrow">{t('aiLevel')}</span>
          <div className="seg" style={{ background: 'var(--sand)' }}>
            {['easy', 'match', 'hard'].map((l) => (
              <button key={l} className={level === l ? 'on' : ''} onClick={() => setLevel(l)}>
                {t(l === 'easy' ? 'aiEasy' : l === 'match' ? 'aiMatch' : 'aiHard')}
              </button>
            ))}
          </div>
          <button className="btn teal" onClick={() => go('duel', { mode: 'ai', level })}>{t('vsAi')} →</button>
        </div>

        <div className={`duel-mode ${premium ? '' : 'locked'}`}>
          <div className="row" style={{ gap: 12 }}>
            <span className="avatar av-sofia">👤</span>
            <span className="grow"><b className="fred" style={{ fontSize: 19 }}>{t('vsPerson')}</b><br /><span className="muted sm">{t('vsPersonD')}</span></span>
            <span className="badge prem">★ PREMIUM</span>
          </div>
          {!premium && <p className="tiny" style={{ color: '#8a2e08', fontWeight: 800 }}>🔒 {t('premiumNeeded')}</p>}
          {pickFriend && premium ? (
            <div className="col" style={{ gap: 8 }}>
              <span className="eyebrow">{t('pickFriend')}</span>
              {FRIENDS.map((f, k) => (
                <button key={f} className="friend-row" onClick={() => person(f)}>
                  <span className={`avatar ${['av-sofia', 'av-marco', 'av-lucia'][k]}`}>{f[0]}</span>
                  <b className="grow">{f}</b>
                  <span className="arrow-r" />
                </button>
              ))}
            </div>
          ) : (
            <div className="row" style={{ gap: 10 }}>
              <button className="btn primary small grow" onClick={() => (premium ? setPickFriend(true) : openPremium())}>{t('playFriend')}</button>
              <button className="btn ghost small grow" onClick={() => person(null)}>{t('playRandom')}</button>
            </div>
          )}
        </div>
      </div>
      <TabBar active="duel-hub" />
    </>
  );
}

export function Duel() {
  const { t, lang, words, go, route, toast } = useApp();
  const mode = route.mode || 'ai';
  const level = route.level || 'match';
  const oppName = useMemo(() => {
    if (mode === 'ai') return t('aiName', { l: t(level === 'easy' ? 'aiEasy' : level === 'match' ? 'aiMatch' : 'aiHard') });
    return route.opp || shuffle(RANDOM_PLAYERS)[0];
  }, []);
  const rate = mode === 'ai' ? AI_RATE[level] : 0.55;
  const [phase, setPhase] = useState('connect');
  const [count, setCount] = useState(3);
  const [left, setLeft] = useState(60);
  const [me, setMe] = useState(0);
  const [them, setThem] = useState(0);
  const [i, setI] = useState(0);
  const [n, setN] = useState(0);
  const list = useMemo(() => queue(words).concat(shuffle(words)).concat(shuffle(words)), []);
  const combo = useCombo();
  const [floats, addFloat] = useFloats();

  useEffect(() => {
    if (phase === 'connect') {
      const id = setTimeout(() => setPhase('ready'), mode === 'ai' ? 500 : 1600);
      return () => clearTimeout(id);
    }
    if (phase === 'ready') {
      if (count <= 0) { setPhase('play'); return; }
      const id = setTimeout(() => setCount((c) => c - 1), 800);
      return () => clearTimeout(id);
    }
    if (phase === 'play') {
      if (left <= 0) { setPhase('result'); return; }
      const id = setTimeout(() => {
        setLeft((l) => l - 1);
        if (Math.random() < rate) setThem((s) => s + (Math.random() < 0.3 ? 20 : 10));
      }, 1000);
      return () => clearTimeout(id);
    }
  }, [phase, count, left]);

  const onDone = (ok, pts) => {
    setN((x) => x + 1);
    if (ok) setMe((s) => s + pts);
    setI((x) => (x + 1) % list.length);
  };
  const oppAvatar = mode === 'ai' ? <span className="avatar av-ai">AI</span> : <span className="avatar av-sofia">{oppName[0]}</span>;
  const header = (
    <div className="duel-vs">
      <div className="p"><span className="avatar av-you">{lang === 'en' ? 'Y' : 'T'}</span><span className="score">{me}</span></div>
      {phase === 'play' ? <span className="duel-clock">{left}s</span> : <span className="muted fred">{t('duelVs')}</span>}
      <div className="p"><span className="score">{them}</span>{oppAvatar}</div>
    </div>
  );
  const top = (extra) => (
    <div className="topbar">
      <button className="iconbtn x" aria-label={t('exit')} onClick={() => go('duel-hub')} />
      <b className="fred grow" style={{ fontSize: 18 }}>{t('duelTitle')}</b>
      {extra}
    </div>
  );

  if (phase === 'connect' || phase === 'ready') {
    const msg = phase === 'connect'
      ? mode === 'ai' ? t('aiReady') : route.opp ? t('challengeSent', { n: oppName }) : t('finding')
      : mode === 'ai' ? t('aiReady') : t('found', { n: oppName });
    return (
      <>
        {top()}
        {header}
        <div className="body" data-screen-label="Duel: get ready" style={{ alignItems: 'center', justifyContent: 'center' }}>
          <span className={`badge ${mode === 'ai' ? 'free' : 'prem'}`}>{mode === 'ai' ? `${t('vsAi')} · FREE` : `${t('vsPerson')} · ★ PREMIUM`}</span>
          <h2 style={{ fontSize: 22, textAlign: 'center' }}>{msg}</h2>
          <div className="countdown" style={{ flex: 'none', height: 160 }}>
            {phase === 'ready'
              ? <span key={count}>{count > 0 ? count : t('duelGo')}</span>
              : <span className="muted" style={{ fontSize: 22, fontWeight: 600 }}>…</span>}
          </div>
        </div>
      </>
    );
  }
  if (phase === 'play') {
    return (
      <>
        {top(<ComboChip c={combo} />)}
        {header}
        <div className="gmeta">
          <div className={`timebar ${left <= 10 ? 'low' : ''}`}><i style={{ width: `${(left / 60) * 100}%` }} /></div>
          <button className="link tiny" onClick={() => setLeft(0)}>{t('endEarly')}</button>
        </div>
        <div className="body" data-screen-label="Duel: play">
          <QuizRound key={i + '-' + n} w={list[i]} onDone={onDone} combo={combo} addFloat={addFloat} fast />
        </div>
        <FloatPts items={floats} />
      </>
    );
  }
  const res = me > them ? 'duelWin' : me < them ? 'duelLose' : 'duelTie';
  return (
    <>
      {top()}
      <div className="body" data-screen-label="Duel: result">
        <div className="col" style={{ alignItems: 'center', gap: 6, paddingTop: 10 }}>
          <h2 style={{ fontSize: 36, color: res === 'duelWin' ? 'var(--teal)' : 'var(--orange)' }}>{t(res)}</h2>
        </div>
        <div className="card row" style={{ justifyContent: 'space-around', padding: 22 }}>
          <div className="col" style={{ alignItems: 'center', gap: 6 }}>
            <span className="avatar av-you" style={{ width: 56, height: 56, fontSize: 22 }}>{lang === 'en' ? 'Y' : 'T'}</span>
            <b className="fred" style={{ fontSize: 30 }}>{me}</b>
            <span className="tiny muted" style={{ fontWeight: 800 }}>{t('you')}</span>
          </div>
          <span className="fred muted" style={{ fontSize: 20 }}>{t('duelVs')}</span>
          <div className="col" style={{ alignItems: 'center', gap: 6 }}>
            <span className={`avatar ${mode === 'ai' ? 'av-ai' : 'av-sofia'}`} style={{ width: 56, height: 56, fontSize: 22 }}>{mode === 'ai' ? 'AI' : oppName[0]}</span>
            <b className="fred" style={{ fontSize: 30 }}>{them}</b>
            <span className="tiny muted" style={{ fontWeight: 800 }}>{oppName}</span>
          </div>
        </div>
        <div className="stats">
          <div className="stat"><b style={{ color: 'var(--orange)' }}>{combo.best}</b><span className="sm muted">{t('sumCombo')}</span></div>
          <div className="stat"><b>{n}</b><span className="sm muted">{t('sumPractised')}</span></div>
        </div>
        <p className="sm muted" style={{ textAlign: 'center' }}>{t('duelBoth', { n })}</p>
        <div className="col" style={{ gap: 12, marginTop: 'auto' }}>
          <button className="btn primary" onClick={() => { setMe(0); setThem(0); setLeft(60); setCount(3); setN(0); setPhase('connect'); }}>{t('rematch')}</button>
          <div className="row" style={{ gap: 10 }}>
            <button className="btn ghost grow" onClick={() => go('duel-hub')}>{t('backDuel')}</button>
            <button className="btn ghost grow" onClick={() => toast(t('shareMock'))}>{t('shareResult')}</button>
          </div>
        </div>
      </div>
    </>
  );
}
