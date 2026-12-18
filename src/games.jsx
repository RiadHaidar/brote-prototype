import { useApp, SORT_CATS, target, native, shuffle, queue, lookalikes, dueKey } from './data.js';
import { GameHeader, FloatPts, useFloats, useCombo, useCountdown, floatAt, Pic, StrengthBar, Flag } from './ui.jsx';

const { useState, useEffect, useRef, useMemo, useCallback } = React;

const poolFor = (words, cat) => (cat ? words.filter((w) => w.cat === cat) : words);

/* ---------------- Swipe Cards (flash cards: recall, flip, swipe right = knew it) ---------------- */

export function SwipeCard({ w, onDone, combo, addFloat, behind }) {
  const { t, lang, accent, speakWord, answer } = useApp();
  const [flipped, setFlipped] = useState(false);
  const [drag, setDrag] = useState(null);
  const [out, setOut] = useState(0); // -1 left, 1 right
  const moved = useRef(false);
  const ref = useRef(null);

  const commit = (ok) => {
    if (out) return;
    setOut(ok ? 1 : -1);
    answer(w.id, ok);
    if (ok) {
      const g = combo ? combo.hit() : 0;
      if (addFloat && g) { const p = floatAt(ref.current); addFloat(g, p[0], p[1] + 40); }
    } else if (combo) combo.miss();
    setTimeout(() => onDone(ok), 260);
  };
  const onDown = (e) => {
    moved.current = false;
    if (!flipped) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    setDrag({ sx: e.clientX, dx: 0 });
  };
  const onMove = (e) => {
    if (!drag) return;
    const dx = e.clientX - drag.sx;
    if (Math.abs(dx) > 6) moved.current = true;
    setDrag({ ...drag, dx });
  };
  const onUp = () => {
    if (!flipped) { setFlipped(true); return; }
    if (!drag) return;
    const dx = drag.dx;
    setDrag(null);
    if (dx > 90) commit(true);
    else if (dx < -90) commit(false);
  };
  const dx = out ? out * 460 : drag ? drag.dx : 0;
  const tint = Math.max(-1, Math.min(1, dx / 120));
  const style = {
    transform: `translateX(${dx}px) rotate(${dx / 18}deg)`,
    background: tint > 0 ? `rgba(220,239,234,${tint})` : tint < 0 ? `rgba(251,230,216,${-tint})` : undefined,
  };
  return (
    <div className="swipe-wrap">
      {behind && <div className="swipe-card ghost-card" />}
      <div ref={ref} className={`swipe-card ${drag ? 'dragging' : ''} ${flipped ? 'flipped' : ''}`} style={style}
        onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp}
        onPointerCancel={() => setDrag(null)} role="button" tabIndex={0}
        onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') setFlipped(true); }}>
        <span className="rw-stamp r" style={{ opacity: Math.max(0, tint) }}>{t('knew')}</span>
        <span className="rw-stamp w" style={{ opacity: Math.max(0, -tint) }}>{t('didnt')}</span>
        {!flipped ? (
          <>
            <Flag which={lang === 'en' ? 'es' : 'en'} />
            <span className="sw-word">{target(w, lang, accent)}</span>
            <button className="link sm" onPointerDown={(e) => e.stopPropagation()} onPointerUp={(e) => e.stopPropagation()}
              onClick={(e) => { e.stopPropagation(); speakWord(w); }}>🔊 {t('hear')}</button>
            <span className="tiny muted sw-tap">{t('tapFlip')}</span>
          </>
        ) : (
          <>
            {w.pic && <Pic w={w} size={64} />}
            <span className="sw-word small">{target(w, lang, accent)}</span>
            <span className="sw-eq" />
            <span className="sw-tr">{native(w, lang, accent)}</span>
          </>
        )}
      </div>
      <div className={`rw-btns sw-btns ${flipped ? '' : 'off'}`}>
        <button className="btn ghost" disabled={!flipped || !!out} onClick={() => commit(false)}>← {t('didnt')}</button>
        <button className="btn teal" disabled={!flipped || !!out} onClick={() => commit(true)}>{t('knew')} →</button>
      </div>
    </div>
  );
}

export function SwipeCards() {
  const { t, words, finish, route, go } = useApp();
  const [deck, setDeck] = useState(() => (route.ids ? shuffle(words.filter((w) => route.ids.includes(w.id))) : queue(poolFor(words, route.cat), 10)));
  const [i, setI] = useState(0);
  const [note, setNote] = useState(null);
  const [requeued, setRequeued] = useState([]);
  const combo = useCombo();
  const [floats, addFloat] = useFloats();
  const total = deck.length;
  const done = (ok) => {
    const w = deck[i];
    const s = words.find((x) => x.id === w.id).s;
    if (ok) setNote({ ok, text: t('comeBack', { d: t(dueKey(Math.min(100, s + 16))) }) });
    else setNote({ ok, text: t('comeBackSoon') });
    let d = deck;
    if (!ok && !requeued.includes(w.id)) {
      // A missed card comes back a few cards later in this session.
      d = deck.slice();
      d.splice(Math.min(d.length, i + 4), 0, w);
      setDeck(d);
      setRequeued((r) => r.concat(w.id));
    }
    if (i + 1 >= d.length) finish('swipe');
    else setI(i + 1);
  };
  const w = deck[i];
  return (
    <>
      <GameHeader title={t('g_swipe')} combo={combo} progress={i / total}
        extra={<span className="pts">{t('cardOf', { a: Math.min(i + 1, total), b: total })}</span>} />
      <div className="body" data-screen-label="Game: Swipe Cards" style={{ paddingTop: 6 }}>
        <span className="hint">{t('swipeHint')}</span>
        {w && <SwipeCard key={i} w={w} onDone={done} combo={combo} addFloat={addFloat} behind={i + 1 < total} />}
        <div className={`sw-note ${note ? (note.ok ? "ok" : "no") : ""}`} key={"note" + i}>{note ? note.text : ' '}</div>
      </div>
      <FloatPts items={floats} />
    </>
  );
}

/* ---------------- Quiz: look-alike answers, lock-in, picture questions ---------------- */

function SlideLock({ disabled, onLock, label, done }) {
  const track = useRef(null);
  const [x, setX] = useState(0);
  const [drag, setDrag] = useState(null);
  const max = () => (track.current ? track.current.clientWidth - 56 : 220);
  const finish = () => { setX(max()); onLock(); };
  useEffect(() => { if (disabled) setX(0); }, [disabled]);
  return (
    <div ref={track} className={`slide-lock ${disabled ? 'off' : ''} ${done ? 'done' : ''}`}
      onClick={() => { if (!disabled && !done && !drag) finish(); }}>
      <span className="sl-label">{label}</span>
      <span className="sl-fill" style={{ width: x + 52 }} />
      <button className="sl-knob" aria-label={label} disabled={disabled || done} style={{ transform: `translateX(${x}px)` }}
        onPointerDown={(e) => { e.stopPropagation(); e.currentTarget.setPointerCapture(e.pointerId); setDrag({ sx: e.clientX, x0: x, moved: false }); }}
        onPointerMove={(e) => { if (!drag) return; const nx = Math.max(0, Math.min(max(), drag.x0 + e.clientX - drag.sx)); if (Math.abs(e.clientX - drag.sx) > 4) drag.moved = true; setX(nx); }}
        onPointerUp={(e) => { e.stopPropagation(); if (!drag) return; const wasMoved = drag.moved; setDrag(null); if (!wasMoved || x > max() * 0.8) finish(); else setX(0); }}
        onClick={(e) => e.stopPropagation()}>
        {done ? '✓' : '→'}
      </button>
    </div>
  );
}

const TILE_COLORS = ['t-orange', 't-sun', 't-teal', 't-plum'];

export function QuizRound({ w, onDone, combo, addFloat, fast }) {
  const { t, lang, accent, words, answer } = useApp();
  // Question type: picture ("¿Qué es esto?"), forward (pick the word in the language being learned)
  // or reverse (see that word, pick its meaning in your own language).
  const kind = useMemo(() => { const r = Math.random(); return w.pic && r < 0.35 ? 'pic' : r < 0.7 ? 'fwd' : 'rev'; }, [w.id]);
  const pic = kind === 'pic';
  const rev = kind === 'rev';
  const other = lang === 'en' ? 'es' : 'en';
  const right = rev ? native(w, lang, accent) : target(w, lang, accent);
  const opts = useMemo(() => shuffle([right].concat(lookalikes(words, w, rev ? other : lang, accent, 3))), [w.id]);
  const [sel, setSel] = useState(null);
  const [locked, setLocked] = useState(false);
  const lockRef = useRef(null);
  const lock = (choice, el) => {
    if (locked) return;
    setLocked(true);
    const ok = choice === right;
    answer(w.id, ok);
    let g = 0;
    if (ok) {
      g = combo ? combo.hit() : 0;
      if (addFloat && g) { const p = floatAt(el); addFloat(g, p[0], p[1]); }
    } else if (combo) combo.miss();
    setTimeout(() => onDone(ok, g), fast ? (ok ? 350 : 800) : ok ? 900 : 1700);
  };
  const tap = (o, e) => {
    if (locked) return;
    if (fast) { setSel(o); lock(o, e.currentTarget); return; }
    setSel(o);
  };
  const learning = lang === 'en' ? t('langEs') : t('langEn');
  return (
    <div className="quizbox">
      {pic ? (
        <div className="quiz-q">
          <span className="quiz-pic">{w.pic}</span>
          <h3 className="quiz-title">{lang === 'en' ? t('picQ_en') : t('picQ_es')}</h3>
        </div>
      ) : rev ? (
        <div className="quiz-q">
          <Flag which={lang === 'en' ? 'en' : 'es'} />
          <h3 className="quiz-title">{t('quizRev', { w: target(w, lang, accent) })}</h3>
        </div>
      ) : (
        <div className="quiz-q">
          <Flag which={lang === 'en' ? 'es' : 'en'} />
          <h3 className="quiz-title">{t('quizQ', { lang: learning, w: native(w, lang, accent) })}</h3>
        </div>
      )}
      {!fast && <span className="hint" style={{ color: 'var(--orange)' }}>☝ {t('lockHint')}</span>}
      <div className="qtiles">
        {opts.map((o, k) => {
          const state = locked ? (o === right ? 'ok' : o === sel ? 'no' : 'dim') : o === sel ? 'sel' : '';
          return (
            <button key={o} className={`qtile ${TILE_COLORS[k]} ${state}`} onClick={(e) => tap(o, e)}>
              <span className="qbox">{(o === sel || (locked && o === right)) ? '✓' : ''}</span>
              <span>{o}</span>
            </button>
          );
        })}
      </div>
      {!fast && (
        <div ref={lockRef}>
          {locked ? (
            <div className={`quiz-res ${sel === right ? 'ok' : 'no'}`}>{sel === right ? t('correct') : t('wrongWas', { w: right })}</div>
          ) : (
            <SlideLock disabled={!sel} done={locked} label={t('slideLock')} onLock={() => lock(sel, lockRef.current)} />
          )}
        </div>
      )}
    </div>
  );
}

export function Quiz() {
  const { t, words, finish, route } = useApp();
  const deck = useMemo(() => queue(poolFor(words, route.cat), 8), []);
  const [i, setI] = useState(0);
  const combo = useCombo();
  const [floats, addFloat] = useFloats();
  const done = () => { if (i + 1 >= deck.length) finish('quiz'); else setI(i + 1); };
  return (
    <>
      <GameHeader title={t('g_quiz')} combo={combo} progress={i / deck.length} />
      <div className="body" data-screen-label="Game: Quiz" style={{ paddingTop: 6 }}>
        <QuizRound key={i} w={deck[i]} onDone={done} combo={combo} addFloat={addFloat} />
      </div>
      <FloatPts items={floats} />
    </>
  );
}

/* ---------------- Match the Pairs ---------------- */

export function PairsBoard({ list, perRound = 5, onFinish, combo, addFloat, onTick }) {
  const { t, lang, accent, answer } = useApp();
  const rounds = useMemo(() => {
    const r = [];
    for (let k = 0; k < list.length; k += perRound) r.push(list.slice(k, k + perRound));
    return r;
  }, []);
  const [ri, setRi] = useState(0);
  const cur = rounds[ri] || [];
  const left = useMemo(() => shuffle(cur), [ri]);
  const right = useMemo(() => shuffle(cur), [ri]);
  const [sel, setSel] = useState(null); // {id, side}
  const [done, setDone] = useState([]);
  const [bad, setBad] = useState(null);
  const [line, setLine] = useState(null);
  const missed = useRef([]);
  const board = useRef(null);
  const dragRef = useRef(null);

  const tileAt = (x, y) => {
    const el = document.elementFromPoint(x, y);
    const tile = el && el.closest('[data-tile]');
    return tile ? { id: tile.dataset.tile, side: tile.dataset.side, el: tile } : null;
  };
  const attempt = (a, b) => {
    setSel(null);
    if (a.id === b.id) {
      answer(a.id, !missed.current.includes(a.id));
      const g = combo.hit();
      const p = floatAt(b.el);
      addFloat(g, p[0], p[1]);
      const nd = done.concat(a.id);
      setDone(nd);
      onTick && onTick(a.id, true);
      if (nd.length === cur.length) {
        setTimeout(() => {
          if (ri + 1 < rounds.length) { setRi(ri + 1); setDone([]); } else onFinish();
        }, 450);
      }
    } else {
      combo.miss();
      const first = a.side === 'l' ? a.id : b.id;
      if (!missed.current.includes(first)) { missed.current.push(first); answer(first, false); }
      onTick && onTick(first, false);
      setBad([a.id + a.side, b.id + b.side]);
      setTimeout(() => setBad(null), 420);
    }
  };
  const center = (el) => {
    const r = board.current.getBoundingClientRect(), b = el.getBoundingClientRect();
    return [b.left - r.left + b.width / 2, b.top - r.top + b.height / 2];
  };
  const onDown = (e) => {
    const tl = tileAt(e.clientX, e.clientY);
    if (!tl || done.includes(tl.id)) return;
    board.current.setPointerCapture(e.pointerId);
    dragRef.current = { from: tl, sx: e.clientX, sy: e.clientY, moved: false };
  };
  const onMove = (e) => {
    const d = dragRef.current;
    if (!d) return;
    if (Math.hypot(e.clientX - d.sx, e.clientY - d.sy) > 8) d.moved = true;
    if (d.moved) {
      const r = board.current.getBoundingClientRect();
      const [x1, y1] = center(d.from.el);
      setLine({ x1, y1, x2: e.clientX - r.left, y2: e.clientY - r.top });
    }
  };
  const onUp = (e) => {
    const d = dragRef.current;
    dragRef.current = null;
    setLine(null);
    if (!d) return;
    if (d.moved) {
      const to = tileAt(e.clientX, e.clientY);
      if (to && to.side !== d.from.side && !done.includes(to.id)) attempt(d.from, to);
      return;
    }
    // Tap: select, or pair with the selected tile on the other side.
    const tl = d.from;
    if (sel && sel.side !== tl.side) attempt(sel, tl);
    else setSel(sel && sel.id === tl.id && sel.side === tl.side ? null : tl);
  };
  const tile = (w, side) => {
    const isDone = done.includes(w.id);
    const isSel = sel && sel.id === w.id && sel.side === side;
    const isBad = bad && bad.includes(w.id + side);
    return (
      <div key={w.id + side} data-tile={w.id} data-side={side}
        className={`ptile ${side === 'l' ? 'pl' : 'pr'} ${isDone ? 'done' : ''} ${isSel ? 'sel' : ''} ${isBad ? 'bad' : ''}`}>
        {side === 'l' ? target(w, lang, accent) : native(w, lang, accent)}
      </div>
    );
  };
  return (
    <div className="pairsbox">
      <div className="pairs-flags">
        <Flag which={lang === 'en' ? 'es' : 'en'} />
        <span className="tiny muted" style={{ fontWeight: 800 }}>{rounds.length > 1 ? t('roundOf', { a: ri + 1, b: rounds.length }) : ''}</span>
        <Flag which={lang === 'en' ? 'en' : 'es'} />
      </div>
      <div ref={board} className="pairs-board" onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp}
        onPointerCancel={() => { dragRef.current = null; setLine(null); }} key={ri}>
        <div className="pcol">{left.map((w) => tile(w, 'l'))}</div>
        <div className="pcol">{right.map((w) => tile(w, 'r'))}</div>
        {line && (
          <svg className="pline"><line x1={line.x1} y1={line.y1} x2={line.x2} y2={line.y2} /></svg>
        )}
      </div>
    </div>
  );
}

export function Pairs() {
  const { t, words, finish, route } = useApp();
  const list = useMemo(() => queue(poolFor(words, route.cat), 10), []);
  const combo = useCombo();
  const [floats, addFloat] = useFloats();
  const [secs, setSecs] = useState(0);
  const [over, setOver] = useState(false);
  useEffect(() => {
    if (over) return;
    const id = setTimeout(() => setSecs((s) => s + 1), 1000);
    return () => clearTimeout(id);
  }, [secs, over]);
  const [found, setFound] = useState(0);
  return (
    <>
      <GameHeader title={t('g_pairs')} combo={combo} progress={found / list.length}
        extra={<span className="pts">{t('time', { n: secs })}</span>} />
      <div className="body" data-screen-label="Game: Match the Pairs" style={{ paddingTop: 6 }}>
        <span className="hint">{t('pairsHint')}</span>
        <PairsBoard list={list} combo={combo} addFloat={addFloat}
          onTick={(id, ok) => ok && setFound((f) => f + 1)}
          onFinish={() => { setOver(true); finish('pairs'); }} />
      </div>
      <FloatPts items={floats} />
    </>
  );
}

/* ---------------- Speed Sort (kept from the first prototype) ---------------- */

export function SpeedSort() {
  const { t, lang, accent, words, answer, finish } = useApp();
  const deck = useMemo(() => shuffle(queue(words.filter((w) => SORT_CATS.includes(w.cat)), 12)), []);
  const [idx, setIdx] = useState(0);
  const [counts, setCounts] = useState({ food: 0, travel: 0, home: 0 });
  const [flash, setFlash] = useState(null);
  const [shake, setShake] = useState(0);
  const [drag, setDrag] = useState(null);
  const [over, setOver] = useState(null);
  const combo = useCombo();
  const [floats, addFloat] = useFloats();
  const ended = useRef(false);
  const end = () => { if (!ended.current) { ended.current = true; setTimeout(() => finish('sort'), 400); } };
  const [left] = useCountdown(45, idx < deck.length, end);
  const w = deck[idx];
  const choose = (cat, el) => {
    if (!w || ended.current) return;
    const ok = w.cat === cat;
    answer(w.id, ok);
    if (ok) {
      const g = combo.hit();
      setCounts((c) => ({ ...c, [cat]: c[cat] + 1 }));
      setFlash(cat);
      if (el) { const p = floatAt(el); addFloat(g, p[0], p[1]); }
      setTimeout(() => setFlash(null), 450);
      if (idx + 1 >= deck.length) end();
      setIdx((i) => i + 1);
    } else {
      combo.miss();
      setShake((s) => s + 1);
      setTimeout(() => setIdx((i) => { if (i + 1 >= deck.length) end(); return i + 1; }), 420);
    }
  };
  const binAt = (x, y) => { const el = document.elementFromPoint(x, y); return el && el.closest('[data-bin]'); };
  const onDown = (e) => { e.currentTarget.setPointerCapture(e.pointerId); setDrag({ sx: e.clientX, sy: e.clientY, dx: 0, dy: 0 }); };
  const onMove = (e) => {
    if (!drag) return;
    setDrag({ ...drag, dx: e.clientX - drag.sx, dy: e.clientY - drag.sy });
    e.currentTarget.style.pointerEvents = 'none';
    const b = binAt(e.clientX, e.clientY);
    e.currentTarget.style.pointerEvents = '';
    setOver(b ? b.dataset.bin : null);
  };
  const onUp = (e) => {
    if (!drag) return;
    e.currentTarget.style.pointerEvents = 'none';
    const b = binAt(e.clientX, e.clientY);
    e.currentTarget.style.pointerEvents = '';
    setDrag(null);
    setOver(null);
    if (b) choose(b.dataset.bin, b);
  };
  return (
    <>
      <GameHeader title={t('g_sort')} combo={combo} timeLeft={left} timeTotal={45} />
      <div className="body" data-screen-label="Game: Speed Sort" style={{ paddingTop: 10 }}>
        <span className="hint">{t('sortHint')}</span>
        <div className="sort-area">
          <div className="sort-stage">
            {w && (
              <div key={w.id + shake} className={`sort-card ${drag ? 'dragging' : 'enter'} ${shake ? 'shake' : ''}`}
                style={drag ? { transform: `translate(${drag.dx}px, ${drag.dy}px) rotate(${drag.dx / 20}deg)` } : null}
                onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp}
                onPointerCancel={() => { setDrag(null); setOver(null); }}>
                {target(w, lang, accent)}
              </div>
            )}
            <span className="tiny muted" style={{ position: 'absolute', bottom: 0, fontWeight: 800 }}>
              {Math.min(idx + 1, deck.length)} / {deck.length}
            </span>
          </div>
          <div className="bins">
            {SORT_CATS.map((c) => (
              <button key={c} data-bin={c} className={`bin ${c} ${over === c ? 'over' : ''} ${flash === c ? 'flash-ok' : ''}`}
                onClick={(e) => choose(c, e.currentTarget)}>
                <span className="count">{counts[c]}</span>{t('cat_' + c)}
              </button>
            ))}
          </div>
        </div>
      </div>
      <FloatPts items={floats} />
    </>
  );
}

/* ---------------- Rescue round: weakest words through quiz, swipe cards, then pairs ---------------- */

export function Rescue() {
  const { t, lang, accent, words, finish, reviveWords, go } = useApp();
  const danger = useMemo(() => words.filter((w) => w.s < 35).sort((a, b) => a.s - b.s).slice(0, 5), []);
  const steps = useMemo(() => {
    const s = danger.map((w) => ({ type: 'quiz', w })).concat(shuffle(danger).map((w) => ({ type: 'swipe', w })));
    if (danger.length >= 2) s.push({ type: 'pairs' });
    return s;
  }, []);
  const [i, setI] = useState(0);
  const [saved, setSaved] = useState([]);
  const combo = useCombo();
  const [floats, addFloat] = useFloats();
  const next = (ok, id) => {
    const ns = ok && id && !saved.includes(id) ? saved.concat(id) : saved;
    setSaved(ns);
    if (i + 1 >= steps.length) { reviveWords(ns); finish('rescue'); } else setI(i + 1);
  };
  if (!danger.length) {
    return (
      <>
        <GameHeader title={t('rescueTitle')} progress={1} />
        <div className="body"><p className="muted">{t('sumNone')}</p></div>
      </>
    );
  }
  const step = steps[i];
  return (
    <>
      <GameHeader title={t('rescueTitle')} combo={combo} progress={i / steps.length} />
      <div className="body" data-screen-label="Rescue round" style={{ paddingTop: 2, gap: 10 }}>
        <div className="rescue-row">
          {danger.map((w) => {
            const live = words.find((x) => x.id === w.id);
            return (
              <span key={w.id} className={`rescue-chip ${saved.includes(w.id) ? 'saved' : ''}`}>
                <b>{target(w, lang, accent)}</b>
                <StrengthBar s={live.s} />
              </span>
            );
          })}
        </div>
        <span className="hint">{step.type === 'pairs' ? t('rescuePairs') : t('rescueSub')}</span>
        {step.type === 'quiz' && <QuizRound key={i} w={step.w} combo={combo} addFloat={addFloat} onDone={(ok) => next(ok, step.w.id)} />}
        {step.type === 'swipe' && <SwipeCard key={i} w={step.w} combo={combo} addFloat={addFloat} onDone={(ok) => next(ok, step.w.id)} />}
        {step.type === 'pairs' && <PairsBoard key={i} list={danger} perRound={5} combo={combo} addFloat={addFloat} onFinish={() => next(false)} />}
      </div>
      <FloatPts items={floats} />
    </>
  );
}
