import { useApp, levelOf, LV_COLOR } from './data.js';

const { useState, useEffect, useRef, useCallback } = React;

export function StatusBar() {
  return (
    <div className="statusbar">
      <span>9:41</span>
      <span className="notch" />
      <span className="sys"><b /><i /></span>
    </div>
  );
}

export function TabBar({ active }) {
  const { t, go } = useApp();
  const tabs = [
    { k: 'home', label: t('home'), icon: 'ti-home' },
    { k: 'words', label: t('words'), icon: 'ti-words' },
    { k: 'games', label: t('play'), icon: 'ti-play' },
    { k: 'duel-hub', label: t('duel'), icon: 'ti-duel' },
  ];
  return (
    <nav className="tabbar">
      {tabs.map((x) => (
        <button key={x.k} className={`tab ${active === x.k ? 'on' : ''}`} onClick={() => go(x.k)}>
          <span className="ti"><span className={x.icon} /></span>
          {x.label}
        </button>
      ))}
    </nav>
  );
}

// Picture for a word: the stand-in emoji, or a text tile when the word has no picture.
export function Pic({ w, size = 56, label }) {
  if (w.pic) return <span className="pic" style={{ fontSize: size }} aria-hidden="true">{w.pic}</span>;
  return <span className="pic none" style={{ fontSize: Math.round(size * 0.42) }} aria-hidden="true">{label || 'Aa'}</span>;
}

export function StrengthBar({ s, wide }) {
  const lv = levelOf(s);
  return (
    <span className={`sbar ${wide ? 'wide' : ''}`} title={`${s}%`}>
      <i style={{ width: `${s}%`, background: LV_COLOR[lv] }} />
    </span>
  );
}

export function useCombo() {
  const [combo, setCombo] = useState(0);
  const [best, setBest] = useState(0);
  const [points, setPoints] = useState(0);
  const [bump, setBump] = useState(0);
  const { reportCombo } = useApp();
  const mult = Math.min(4, 1 + Math.floor(combo / 3));
  const ref = useRef(0);
  const hit = useCallback(() => {
    const nc = ref.current + 1;
    ref.current = nc;
    const gained = 10 * Math.min(4, 1 + Math.floor(nc / 3));
    setCombo(nc);
    setPoints((p) => p + gained);
    setBest((b) => Math.max(b, nc));
    setBump((b) => b + 1);
    reportCombo(nc, gained);
    return gained;
  }, [reportCombo]);
  const miss = useCallback(() => {
    ref.current = 0;
    setCombo(0);
  }, []);
  return { combo, best, points, mult, hit, miss, bump };
}

export function ComboChip({ c }) {
  const { t } = useApp();
  return (
    <span key={c.bump} className={`combo ${c.combo >= 3 ? 'hot' : ''} ${c.bump ? 'pop' : ''}`}>
      {t('combo')} {c.combo} <b>x{c.mult}</b>
    </span>
  );
}

export function useCountdown(seconds, running, onEnd) {
  const [left, setLeft] = useState(seconds);
  const endRef = useRef(onEnd);
  endRef.current = onEnd;
  useEffect(() => {
    if (!running) return;
    if (left <= 0) {
      endRef.current && endRef.current();
      return;
    }
    const id = setTimeout(() => setLeft((l) => l - 1), 1000);
    return () => clearTimeout(id);
  }, [left, running]);
  return [left, setLeft];
}

export function GameHeader({ title, combo, progress, timeLeft, timeTotal, onExit, extra }) {
  const { t, go } = useApp();
  const pct = timeTotal ? (timeLeft / timeTotal) * 100 : progress * 100;
  return (
    <>
      <div className="ghead">
        <button className="iconbtn x" aria-label={t('exit')} onClick={onExit || (() => go('games'))} />
        <span className="title">{title}</span>
        {combo && <ComboChip c={combo} />}
      </div>
      <div className="gmeta">
        <div className={`timebar ${timeTotal && timeLeft <= 10 ? 'low' : ''}`}>
          <i style={{ width: `${Math.max(0, pct)}%` }} />
        </div>
        {extra}
        {timeTotal ? <span className="pts">{timeLeft}s</span> : null}
        {combo && <span className="pts">{combo.points} {t('pts')}</span>}
      </div>
    </>
  );
}

export function FloatPts({ items }) {
  return items.map((f) => (
    <span key={f.id} className="floatpts" style={{ left: f.x, top: f.y }}>+{f.v}</span>
  ));
}

export function useFloats() {
  const [items, setItems] = useState([]);
  const add = useCallback((v, x, y) => {
    const id = Math.random();
    setItems((a) => a.concat({ id, v, x, y }));
    setTimeout(() => setItems((a) => a.filter((f) => f.id !== id)), 850);
  }, []);
  return [items, add];
}

// Position (relative to the phone screen) for a floating "+points" label above an element.
export function floatAt(el) {
  if (!el) return [150, 300];
  const r = el.closest('.screen').getBoundingClientRect();
  const b = el.getBoundingClientRect();
  return [b.left - r.left + b.width / 2 - 14, b.top - r.top - 6];
}

export function Sheet({ onClose, children }) {
  return (
    <>
      <div className="scrim" onClick={onClose} />
      <div className="sheet" role="dialog">
        <div className="grab" />
        {children}
      </div>
    </>
  );
}

export function GoalRing({ a, b }) {
  const r = 27, c = 2 * Math.PI * r, p = Math.min(1, a / b);
  return (
    <div className="goalring">
      <svg width="64" height="64" viewBox="0 0 64 64">
        <circle cx="32" cy="32" r={r} fill="none" stroke="#F3EBDD" strokeWidth="7" />
        <circle cx="32" cy="32" r={r} fill="none" stroke="#0F766E" strokeWidth="7" strokeLinecap="round"
          strokeDasharray={c} strokeDashoffset={c * (1 - p)} style={{ transition: 'stroke-dashoffset .6s ease' }} />
      </svg>
      <span className="num">{a}</span>
    </div>
  );
}

export function Flag({ which }) {
  // which: 'es' | 'en'; follows the accent setting (Spain / Mexico, US / UK).
  // The accent setting applies to the language being learned.
  const { accent, lang } = useApp();
  const f = which === 'es' ? (lang === 'en' && accent === 'a' ? '🇲🇽' : '🇪🇸') : lang === 'es' && accent === 'b' ? '🇬🇧' : '🇺🇸';
  return <span className="flag-chip">{f} {which.toUpperCase()}</span>;
}
