import { useApp, target, native, shuffle, exampleOf, speak } from './data.js';
import { Pic, Flag } from './ui.jsx';

const { useState, useEffect, useMemo } = React;

// Feature 1's learning step: introduce a topic's new words one at a time (picture, word, audio, example),
// with a quick "Which one is …?" check after every 3 words. Finished words join the review queue.
export function Learn() {
  const { t, lang, accent, allWords, go, route, speakWord, learnWords } = useApp();
  const cat = route.cat || 'home';
  const lesson = useMemo(() => allWords.filter((w) => w.cat === cat && w.isNew).slice(0, 6), []);
  const steps = useMemo(() => {
    const s = [];
    lesson.forEach((w, i) => {
      s.push({ type: 'intro', w, n: i + 1 });
      const groupEnd = (i + 1) % 3 === 0 || i === lesson.length - 1;
      if (groupEnd) {
        const group = lesson.slice(Math.floor(i / 3) * 3, i + 1);
        shuffle(group).forEach((g) => s.push({ type: 'check', w: g, group }));
      }
    });
    return s;
  }, []);
  const [i, setI] = useState(0);
  const [results, setResults] = useState({});
  const [done, setDone] = useState(false);
  const exit = () => go('category', { cat });

  if (!lesson.length) {
    return (
      <>
        <div className="topbar"><button className="iconbtn x" aria-label={t('exit')} onClick={exit} /><b className="fred">{t('learnTitle', { c: t('cat_' + cat) })}</b></div>
        <div className="body"><p className="muted">{t('allLearned')}</p></div>
      </>
    );
  }
  const next = (res) => {
    const r = res ? { ...results, ...res } : results;
    setResults(r);
    if (i + 1 >= steps.length) { learnWords(Object.fromEntries(lesson.map((w) => [w.id, r[w.id] !== false]))); setDone(true); }
    else setI(i + 1);
  };

  if (done) {
    return (
      <div className="body" data-screen-label="Learn: done" style={{ paddingTop: 16 }}>
        <div className="sum-hero"><span className="sum-badge">🌱</span>
          <h2 style={{ fontSize: 28, textAlign: 'center' }}>{t('learnDoneTitle', { n: lesson.length })}</h2>
          <p className="muted sm" style={{ textAlign: 'center' }}>{t('learnDoneSub')}</p>
        </div>
        <div className="card col" style={{ gap: 8 }}>
          {lesson.map((w) => (
            <div key={w.id} className="row" style={{ gap: 10 }}>
              {w.pic ? <Pic w={w} size={26} /> : <span className="pic none" style={{ fontSize: 11, width: 30, height: 30 }}>Aa</span>}
              <b className="grow">{target(w, lang, accent)} <span className="muted sm">· {native(w, lang, accent)}</span></b>
              <span className="tiny" style={{ fontWeight: 800, color: results[w.id] === false ? 'var(--orange)' : 'var(--teal)' }}>
                {results[w.id] === false ? '↻' : '✓'}
              </span>
            </div>
          ))}
        </div>
        <div className="col" style={{ gap: 12, marginTop: 'auto' }}>
          <button className="btn primary" onClick={() => go('game-swipe', { ids: lesson.map((w) => w.id) })}>{t('practiseNow')}</button>
          <button className="btn ghost" onClick={exit}>{t('backTopic', { c: t('cat_' + cat) })}</button>
        </div>
      </div>
    );
  }

  const step = steps[i];
  return (
    <>
      <div className="ghead">
        <button className="iconbtn x" aria-label={t('exit')} onClick={exit} />
        <span className="title">{t('learnTitle', { c: t('cat_' + cat) })}</span>
      </div>
      <div className="gmeta"><div className="timebar"><i style={{ width: `${(i / steps.length) * 100}%` }} /></div></div>
      <div className="body" data-screen-label={step.type === 'intro' ? 'Learn: new word' : 'Learn: quick check'} style={{ paddingTop: 6 }}>
        {step.type === 'intro'
          ? <Intro key={i} w={step.w} n={step.n} total={lesson.length} onNext={() => next()} />
          : <Check key={i} w={step.w} group={step.group} onDone={(ok) => next({ [step.w.id]: ok && results[step.w.id] !== false })} />}
      </div>
    </>
  );
}

function Intro({ w, n, total, onNext }) {
  const { t, lang, accent, speakWord } = useApp();
  const ex = exampleOf(w, lang, accent);
  const sentenceCode = lang === 'en' ? (accent === 'b' ? 'es-ES' : 'es-MX') : accent === 'b' ? 'en-GB' : 'en-US';
  useEffect(() => { const id = setTimeout(() => speakWord(w), 350); return () => clearTimeout(id); }, []);
  return (
    <div className="learn-card">
      <div className="row between" style={{ width: '100%' }}>
        <span className="badge prem" style={{ background: 'var(--teal-soft)', color: 'var(--teal)' }}>{t('newOf', { a: n, b: total })}</span>
        <Flag which={lang === 'en' ? 'es' : 'en'} />
      </div>
      <div className="learn-pic">{w.pic ? <span className="pic" style={{ fontSize: 110 }}>{w.pic}</span> : <span className="learn-nopic">{native(w, lang, accent)}</span>}</div>
      <h2 className="learn-word">{target(w, lang, accent)}</h2>
      <p className="learn-tr">{native(w, lang, accent)}</p>
      <button className="btn teal small" onClick={() => speakWord(w)}>🔊 {t('hear')}</button>
      {ex && (
        <button className="learn-ex" onClick={() => speak(ex[0], sentenceCode)}>
          <span>🔊 <b>{ex[0]}</b></span>
          <span className="muted sm">{ex[1]}</span>
        </button>
      )}
      <button className="btn primary" style={{ width: '100%', marginTop: 'auto' }} onClick={onNext}>{t('gotIt')} →</button>
    </div>
  );
}

function Check({ w, group, onDone }) {
  const { t, lang, accent, allWords, speakWord } = useApp();
  // Options: the words just learned plus one other from the same topic, as pictures (or text for words without one).
  const opts = useMemo(() => {
    const extra = shuffle(allWords.filter((x) => x.cat === w.cat && !group.some((g) => g.id === x.id))).slice(0, 4 - group.length);
    return shuffle(group.concat(extra));
  }, []);
  const [picked, setPicked] = useState(null);
  useEffect(() => { const id = setTimeout(() => speakWord(w), 300); return () => clearTimeout(id); }, []);
  const pick = (o) => {
    if (picked) return;
    setPicked(o.id);
    setTimeout(() => onDone(o.id === w.id), o.id === w.id ? 700 : 1500);
  };
  const usePics = opts.every((o) => o.pic);
  return (
    <div className="quizbox">
      <div className="quiz-q">
        <span className="eyebrow">{t('checkTitle')}</span>
        <h3 className="quiz-title">{t('whichIs', { w: target(w, lang, accent) })}</h3>
        <button className="link sm" onClick={() => speakWord(w)}>🔊 {t('hear')}</button>
      </div>
      <div className="check-grid">
        {opts.map((o) => {
          const st = picked ? (o.id === w.id ? 'ok' : o.id === picked ? 'no' : 'dim') : '';
          return (
            <button key={o.id} className={`check-opt ${st}`} onClick={() => pick(o)}>
              {usePics ? <span className="pic" style={{ fontSize: 54 }}>{o.pic}</span> : <b className="fred" style={{ fontSize: 18 }}>{native(o, lang, accent)}</b>}
              {picked && <span className="tiny" style={{ fontWeight: 800 }}>{native(o, lang, accent)}</span>}
            </button>
          );
        })}
      </div>
    </div>
  );
}
