import { useApp, PLACEMENT, CATS, CAT_PIC, target, native, levelOf, dueKey, queue } from './data.js';
import { TabBar, Pic, StrengthBar, Sheet, GoalRing } from './ui.jsx';

const { useState, useEffect, useMemo } = React;

function Mark({ size = 40 }) {
  return <span className="mark" style={{ width: size, height: size, fontSize: size * 0.5 }}>b</span>;
}

/* ---------------- Onboarding ---------------- */

export function Welcome() {
  const { t, setLang, go, toast } = useApp();
  const pick = (l) => { setLang(l); go('placement'); };
  return (
    <div className="onb" data-screen-label="Onboarding: direction">
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 14 }}>
        <div className="brandmark"><Mark size={46} /><span className="word">brote</span></div>
        <h2 style={{ fontSize: 30, lineHeight: 1.1 }}>
          Learn the words that matter.<br />
          <span style={{ color: 'var(--orange)' }}>Aprende las que importan.</span>
        </h2>
        <p className="muted">No limits. Sin límites. English ↔ Español, both ways.</p>
      </div>
      <div className="col" style={{ gap: 12 }}>
        <span className="eyebrow">Choose / Elige</span>
        <button className="dir-card" onClick={() => pick('en')}>
          <span className="flag en">EN</span>
          <span className="grow"><h3>{t('dirEn')}</h3><span className="muted sm">{t('dirEnSub')}</span></span>
          <span className="arrow-r" />
        </button>
        <button className="dir-card" onClick={() => pick('es')}>
          <span className="flag es">ES</span>
          <span className="grow"><h3>{t('dirEs')}</h3><span className="muted sm">{t('dirEsSub')}</span></span>
          <span className="arrow-r" />
        </button>
        <button className="link" style={{ marginTop: 6 }} onClick={() => toast('Sign-in is mocked in this prototype')}>
          I already have an account · Ya tengo cuenta
        </button>
      </div>
    </div>
  );
}

function Steps({ n }) {
  return <div className="steps">{[1, 2, 3].map((i) => <i key={i} className={i <= n ? 'on' : ''} />)}</div>;
}

export function Placement() {
  const { t, lang, go, setPlaceLevel } = useApp();
  const [sel, setSel] = useState([]);
  const [shown, setShown] = useState(false);
  const list = PLACEMENT[lang];
  const level = sel.length <= 2 ? 0 : sel.length <= 5 ? 1 : 2;
  const toggle = (w) => { setShown(false); setSel((s) => (s.includes(w) ? s.filter((x) => x !== w) : s.concat(w))); };
  return (
    <div className="onb" data-screen-label="Onboarding: placement">
      <div className="row">
        <button className="iconbtn back" aria-label="Back" onClick={() => go('welcome')} />
        <div className="grow"><Steps n={2} /></div>
      </div>
      <span className="eyebrow">{t('step', { n: 2 })}</span>
      <h2 style={{ fontSize: 26, lineHeight: 1.15 }}>{t('placeTitle')}</h2>
      <p className="muted">{t('placeSub')}</p>
      <div className="pchips">
        {list.map((w) => (
          <button key={w} className={`pchip ${sel.includes(w) ? 'on' : ''}`} onClick={() => toggle(w)}>{w}</button>
        ))}
      </div>
      <div style={{ flex: 1 }} />
      {shown && <div className="result-note">{t('placeResult' + level)}</div>}
      <button className="btn primary" onClick={() => {
        if (!shown) { setShown(true); setPlaceLevel(level); return; }
        go('goal');
      }}>{t('continue')}</button>
    </div>
  );
}

export function Goal() {
  const { t, go, goal, setGoal, accent, setAccent } = useApp();
  const opts = [
    { k: 8, label: t('goalEasy'), m: 5, f: 1 },
    { k: 12, label: t('goalSteady'), m: 10, f: 2 },
    { k: 15, label: t('goalSerious'), m: 15, f: 3 },
  ];
  return (
    <div className="onb" data-screen-label="Onboarding: daily goal">
      <div className="row">
        <button className="iconbtn back" aria-label="Back" onClick={() => go('placement')} />
        <div className="grow"><Steps n={3} /></div>
      </div>
      <span className="eyebrow">{t('step', { n: 3 })}</span>
      <h2 style={{ fontSize: 26 }}>{t('goalTitle')}</h2>
      <p className="muted">{t('goalSub')}</p>
      <div className="col">
        {opts.map((o) => (
          <button key={o.k} className={`goal-opt ${goal === o.k ? 'on' : ''}`} onClick={() => setGoal(o.k)}>
            <span className="dots">{[1, 2, 3].map((i) => <i key={i} className={i <= o.f ? 'f' : ''} style={{ height: 8 + i * 6 }} />)}</span>
            <span className="grow">
              <b className="fred" style={{ fontSize: 18 }}>{o.label}</b><br />
              <span className="muted sm">{t('newWords', { n: o.k })}</span>
            </span>
            <span className="muted sm" style={{ fontWeight: 800 }}>{t('mins', { n: o.m })}</span>
          </button>
        ))}
      </div>
      <div className="col" style={{ gap: 8 }}>
        <span className="eyebrow">{t('variantTitle')}</span>
        <div className="seg" style={{ background: 'var(--sand)' }}>
          <button className={accent === 'a' ? 'on' : ''} onClick={() => setAccent('a')}>{t('variantA')}</button>
          <button className={accent === 'b' ? 'on' : ''} onClick={() => setAccent('b')}>{t('variantB')}</button>
        </div>
      </div>
      <div style={{ flex: 1 }} />
      <button className="btn primary" onClick={() => go('home')}>{t('startLearning')}</button>
    </div>
  );
}

/* ---------------- Home ---------------- */

export function Home() {
  const { t, lang, accent, words, allWords, go, goal, today, streak, premium, openPremium } = useApp();
  const newCat = CATS.find((c) => allWords.some((w) => w.cat === c && w.isNew));
  const newN = newCat ? allWords.filter((w) => w.cat === newCat && w.isNew).length : 0;
  const danger = words.filter((w) => w.s < 35);
  const due = words.filter((w) => w.s < 60).length;
  return (
    <>
      <div className="body" data-screen-label="Home">
        <div className="row between" style={{ paddingTop: 4 }}>
          <div>
            <span className="eyebrow">{t('hi')}</span>
            <h2 style={{ fontSize: 26 }}>brote</h2>
          </div>
          <div className="row" style={{ gap: 8 }}>
            {premium && <span className="chip prem">★ {t('premiumOn')}</span>}
            <span className="chip"><span className="flame" /> {t('streak', { n: streak })}</span>
          </div>
        </div>

        <div className="card row" style={{ gap: 14 }}>
          <GoalRing a={Math.min(today, goal)} b={goal} />
          <div className="grow">
            <b className="fred" style={{ fontSize: 18 }}>{t('todayGoal')}</b>
            <p className="muted sm">{t('reviews', { a: Math.min(today, goal), b: goal })}</p>
            <p className="tiny muted" style={{ marginTop: 4, fontWeight: 700 }}>{t('queue', { n: due })}</p>
          </div>
        </div>

        {danger.length > 0 && (
          <button className="danger-card" onClick={() => go('rescue')}>
            <span className="danger-ic">!</span>
            <span className="grow">
              <b className="fred" style={{ fontSize: 17 }}>{t('danger', { n: Math.min(5, danger.length) })}</b><br />
              <span className="sm" style={{ color: '#8a2e08' }}>{t('dangerSub')}</span>
              <span className="danger-words">
                {danger.slice(0, 5).map((w) => <span key={w.id}>{target(w, lang, accent)}</span>)}
              </span>
            </span>
            <span className="btn small primary" style={{ minHeight: 36 }}>{t('rescueBtn')}</span>
          </button>
        )}

        {newCat ? (
          <button className="learn-home" onClick={() => go('learn', { cat: newCat })}>
            <span className="lh-pics">{allWords.filter((w) => w.cat === newCat && w.isNew).slice(0, 3).map((w) => <span key={w.id}>{w.pic || 'Aa'}</span>)}</span>
            <span className="grow"><b className="fred" style={{ fontSize: 17 }}>{t('homeLearn')}</b><br />
              <span className="sm muted">{t('homeLearnSub', { n: Math.min(6, newN), c: t('cat_' + newCat) })}</span></span>
            <span className="btn small teal" style={{ minHeight: 36 }}>{t('learnBtn')}</span>
          </button>
        ) : <p className="tiny muted" style={{ fontWeight: 800 }}>✓ {t('allNew')}</p>}

        <div className="col" style={{ gap: 8 }}>
          <span className="eyebrow">{t('quickStart')}</span>
          <div className="quick-grid">
            {[
              ['game-swipe', 'swipe', 'g_swipe'],
              ['game-quiz', 'quiz', 'g_quiz'],
              ['game-pairs', 'pairs', 'g_pairs'],
              ['duel-hub', 'duel', 'duelCard'],
            ].map(([r, ic, k]) => (
              <button key={r} className="quick" onClick={() => go(r)}>
                <span className={`gicon ${ic}`} />
                <b>{t(k)}</b>
              </button>
            ))}
          </div>
        </div>

        <div className="col" style={{ gap: 8 }}>
          <div className="row between">
            <span className="eyebrow">{t('categories')}</span>
            <button className="link" onClick={() => go('words')}>{t('words')} →</button>
          </div>
          <div className="cat-strip">
            {CATS.map((c) => (
              <button key={c} className="cat-mini" onClick={() => go('category', { cat: c })}>
                <span className="cm-pic">{CAT_PIC[c]}</span>
                <b>{t('cat_' + c)}</b>
              </button>
            ))}
          </div>
        </div>

        {!premium && (
          <button className="prem-banner" onClick={openPremium}>
            <span>★</span>
            <span className="grow"><b>{t('goPremium')}</b> <span className="muted tiny">· {t('premiumOnce')}</span><br />
              <span className="tiny muted">{t('pr1')} · {t('pr2')} · {t('pr3')}</span></span>
            <span className="arrow-r" />
          </button>
        )}
      </div>
      <TabBar active="home" />
    </>
  );
}

/* ---------------- Words: categories + picture grid ---------------- */

export function Words() {
  const { t, allWords: words, go } = useApp();
  return (
    <>
      <div className="topbar"><h2 style={{ fontSize: 26 }}>{t('wordsTitle')}</h2></div>
      <div className="body" data-screen-label="Words: categories" style={{ paddingTop: 0 }}>
        <p className="muted sm">{t('wordsSub')}</p>
        <div className="cat-grid">
          {CATS.map((c) => {
            const list = words.filter((w) => w.cat === c);
            const learned = list.filter((w) => !w.isNew);
            const avg = Math.round(learned.reduce((a, w) => a + w.s, 0) / Math.max(1, learned.length));
            const nNew = list.length - learned.length;
            return (
              <button key={c} className="cat-card" onClick={() => go('category', { cat: c })}>
                <span className="cc-pics">{list.filter((w) => w.pic).slice(0, 3).map((w) => <span key={w.id}>{w.pic}</span>)}
                  {!list.some((w) => w.pic) && <span className="cc-text">Aa</span>}</span>
                <b className="fred">{t('cat_' + c)}</b>
                <span className="tiny muted" style={{ fontWeight: 700 }}>{t('nWords', { n: list.length })}{nNew ? <span className="new-count"> · {t('nNew', { n: nNew })}</span> : null}</span>
                <StrengthBar s={avg} wide />
              </button>
            );
          })}
        </div>
      </div>
      <TabBar active="words" />
    </>
  );
}

export function Category() {
  const { t, lang, accent, allWords: words, go, route } = useApp();
  const cat = route.cat || 'home';
  const [q, setQ] = useState('');
  const [searching, setSearching] = useState(false);
  const [menu, setMenu] = useState(false);
  const [hideTr, setHideTr] = useState(false);
  const [open, setOpen] = useState(null);
  const list = words.filter((w) => w.cat === cat);
  const ql = q.trim().toLowerCase();
  const shown = ql ? list.filter((w) => (w.en + ' ' + w.es + ' ' + (w.esB || '')).toLowerCase().includes(ql)) : list;
  const word = open && words.find((w) => w.id === open);
  const newCount = list.filter((w) => w.isNew).length;
  return (
    <>
      <div className="topbar cat-top">
        <button className="iconbtn back" aria-label="Back" onClick={() => go('words')} />
        {searching ? (
          <input autoFocus className="search" value={q} placeholder={t('searchPh', { c: t('cat_' + cat) })}
            onChange={(e) => setQ(e.target.value)} />
        ) : (
          <h2 className="grow cat-title">{t('cat_' + cat)}</h2>
        )}
        <button className="iconbtn" aria-label="Search" onClick={() => { setSearching((s) => !s); setQ(''); }}>
          {searching ? <span className="x" /> : <span className="ic-search" />}
        </button>
        <button className="iconbtn" aria-label="More" onClick={() => setMenu(true)}><span className="ic-more" /></button>
      </div>
      <div className="body" data-screen-label="Words: picture grid" style={{ paddingTop: 2 }}>
        <div className="row between">
          <span className="tiny muted" style={{ fontWeight: 800 }}>{t('nWords', { n: list.length })}</span>
          <button className="link tiny" onClick={() => setHideTr((h) => !h)}>{hideTr ? t('showTr') : t('hideTr')}</button>
        </div>
        {newCount > 0 && !ql && (
          <button className="learn-home" onClick={() => go('learn', { cat })}>
            <span className="lh-pics">{list.filter((w) => w.isNew).slice(0, 3).map((w) => <span key={w.id}>{w.pic || 'Aa'}</span>)}</span>
            <span className="grow"><b className="fred" style={{ fontSize: 16 }}>{t('learnNew', { n: Math.min(6, newCount) })}</b><br />
              <span className="tiny muted" style={{ fontWeight: 700 }}>{t('learnHint')}</span></span>
            <span className="btn small teal" style={{ minHeight: 36 }}>{t('learnBtn')}</span>
          </button>
        )}
        {shown.length === 0 && <p className="muted sm" style={{ textAlign: 'center', padding: 20 }}>{t('noResults', { q })}</p>}
        <div className="pgrid">
          {shown.map((w) => (
            <button key={w.id} className={`pcard ${w.pic ? '' : 'nopic'} ${w.isNew ? 'isnew' : ''}`} onClick={() => setOpen(w.id)}>
              {w.isNew && <span className="new-tag">{t('newTag')}</span>}
              <Pic w={w} size={46} />
              <b className="pc-word">{target(w, lang, accent)}</b>
              <span className={`pc-tr ${hideTr ? 'hid' : ''}`}>{native(w, lang, accent)}</span>
              {w.isNew ? <span className="tiny muted" style={{ fontWeight: 800 }}>{t('notLearned')}</span> : <StrengthBar s={w.s} />}
            </button>
          ))}
        </div>
        {newCount === 0 && <p className="tiny muted" style={{ textAlign: 'center', fontWeight: 800 }}>✓ {t('allLearned')}</p>}
        <button className="btn primary" onClick={() => go('games', { cat })}>{t('practiseCat')}</button>
      </div>
      {menu && (
        <Sheet onClose={() => setMenu(false)}>
          <h3 style={{ fontSize: 20 }}>{t('menuTitle', { c: t('cat_' + cat) })}</h3>
          {newCount > 0 && <button className="menu-item" onClick={() => go('learn', { cat })}>{t('learnNew', { n: Math.min(6, newCount) })}</button>}
          <button className="menu-item" onClick={() => { setHideTr((h) => !h); setMenu(false); }}>{hideTr ? t('showTr') : t('hideTr')}</button>
          <button className="menu-item" onClick={() => go('game-swipe', { cat })}>{t('g_swipe')}</button>
          <button className="menu-item" onClick={() => go('game-quiz', { cat })}>{t('g_quiz')}</button>
          <button className="menu-item" onClick={() => go('game-pairs', { cat })}>{t('g_pairs')}</button>
        </Sheet>
      )}
      {word && <WordSheet w={word} onClose={() => setOpen(null)} />}
    </>
  );
}

export function WordSheet({ w, onClose }) {
  const { t, lang, accent, speakWord, premium, openPremium, toast, go } = useApp();
  const lv = levelOf(w.s);
  return (
    <Sheet onClose={onClose}>
      <div className="ws-head">
        <Pic w={w} size={72} label={native(w, lang, accent)} />
        <div className="grow">
          <h2 style={{ fontSize: 30, color: 'var(--orange)' }}>{target(w, lang, accent)}</h2>
          <p className="fred" style={{ fontSize: 20, color: 'var(--teal)' }}>{native(w, lang, accent)}</p>
          {w.esB && lang === 'en' && (
            <p className="tiny muted" style={{ fontWeight: 700 }}>{accent === 'b' ? 'Latin America: ' + w.es : 'Spain: ' + w.esB}</p>
          )}
        </div>
      </div>
      <div className="row" style={{ gap: 10 }}>
        <button className="btn teal small grow" onClick={() => { if (!speakWord(w)) toast(t('toastNoAudio')); }}>🔊 {t('hear')}</button>
        <button className="btn ghost small grow" onClick={() => (premium ? (speakWord(w, 0.9) || toast(t('toastNoAudio'))) : openPremium())}>
          ✨ {premium ? t('aiVoice') : t('aiVoiceLocked')}
        </button>
      </div>
      {w.isNew ? (
        <button className="btn primary" onClick={() => go('learn', { cat: w.cat })}>🌱 {t('learnIt')}</button>
      ) : (
      <div className="col" style={{ gap: 6 }}>
        <div className="row between">
          <span className="eyebrow">{t('strength')}</span>
          <span className="tiny" style={{ fontWeight: 800 }}>{t('lv' + lv)}</span>
        </div>
        <StrengthBar s={w.s} wide />
        <span className="tiny muted" style={{ fontWeight: 700 }}>{t('nextReview', { d: t(dueKey(w.s)) })}</span>
      </div>
      )}
      <button className="btn ghost" onClick={onClose}>{t('close')}</button>
    </Sheet>
  );
}

/* ---------------- Play hub ---------------- */

export function Games() {
  const { t, words, go, route } = useApp();
  const cat = route.cat;
  const danger = words.filter((w) => w.s < 35).length;
  const due = words.filter((w) => w.s < 60).length;
  const games = [
    ['game-swipe', 'swipe', 'g_swipe', 'g_swipeD'],
    ['game-quiz', 'quiz', 'g_quiz', 'g_quizD'],
    ['game-pairs', 'pairs', 'g_pairs', 'g_pairsD'],
    ['game-sort', 'sort', 'g_sort', 'g_sortD'],
  ];
  return (
    <>
      <div className="topbar"><h2 style={{ fontSize: 26 }}>{t('gamesTitle')}</h2></div>
      <div className="body" data-screen-label="Play hub" style={{ paddingTop: 0 }}>
        <div className="row between">
          <span className="chip">{cat ? t('onlyCat', { c: t('cat_' + cat) }) : t('queue', { n: due })}</span>
          {cat && <button className="link tiny" onClick={() => go('games')}>{t('clearFilter')}</button>}
        </div>
        {games.map(([r, ic, k, d]) => {
          const sortWithCat = r === 'game-sort' && cat;
          return (
            <button key={r} className="game-card" onClick={() => go(r, sortWithCat ? {} : { cat })}>
              <span className={`gicon ${ic}`} />
              <span className="grow"><b className="fred" style={{ fontSize: 18 }}>{t(k)}</b><br /><span className="muted sm">{t(d)}</span></span>
              <span className="arrow-r" />
            </button>
          );
        })}
        <div className="two">
          <button className="game-card tall" onClick={() => go('rescue')} disabled={!danger}>
            <span className="gicon rescue" />
            <b className="fred">{t('rescueCard')}</b>
            <span className="muted tiny">{t('rescueCardD', { n: Math.min(5, danger) })}</span>
          </button>
          <button className="game-card tall" onClick={() => go('duel-hub')}>
            <span className="gicon duel" />
            <b className="fred">{t('duelCard')}</b>
            <span className="muted tiny">{t('duelCardD')}</span>
          </button>
        </div>
        <p className="tiny muted" style={{ textAlign: 'center', fontWeight: 700 }}>{t('unlimited')}</p>
      </div>
      <TabBar active="games" />
    </>
  );
}

/* ---------------- After a session ---------------- */

export function Summary() {
  const { t, lang, accent, words, session, go, premium, openPremium } = useApp();
  const s = session || { answers: 0, correct: 0, best: 0, points: 0, touched: [], start: {}, kind: '' };
  const rescue = s.kind === 'rescue';
  const touched = words.filter((w) => s.touched.includes(w.id));
  const stronger = touched.filter((w) => w.s > (s.start[w.id] ?? w.s)).sort((a, b) => (b.s - s.start[b.id]) - (a.s - s.start[a.id]));
  const acc = s.answers ? Math.round((s.correct / s.answers) * 100) : 0;
  const leave = (to) => { if (to === 'home' && !premium) go('ad', { next: 'home' }); else go(to); };
  return (
    <div className="body" data-screen-label="Session summary" style={{ paddingTop: 10 }}>
      <div className="sum-hero">
        <span className="sum-badge">{rescue ? '🛟' : '🎉'}</span>
        <h2 style={{ fontSize: 30 }}>{rescue ? t('sumRescue') : t('sumTitle')}</h2>
        <p className="muted sm" style={{ fontWeight: 700 }}>{t('noLimits')}</p>
      </div>
      <div className="stats">
        <div className="stat"><b>{touched.length}</b><span className="sm muted">{t('sumPractised')}</span></div>
        <div className="stat"><b>{acc}%</b><span className="sm muted">{t('sumAccuracy')}</span></div>
        <div className="stat"><b style={{ color: 'var(--orange)' }}>{s.best}</b><span className="sm muted">{t('sumCombo')}</span></div>
        <div className="stat"><b>{s.points}</b><span className="sm muted">{t('sumPoints')}</span></div>
      </div>
      <div className="card">
        <b className="fred" style={{ fontSize: 17 }}>{t('sumStronger')}</b>
        <div style={{ marginTop: 6 }}>
          {stronger.length === 0 && <p className="sm muted">{t('sumNone')}</p>}
          {stronger.slice(0, 6).map((w) => (
            <div key={w.id} className="grew">
              <Pic w={w} size={24} label="Aa" />
              <span className="grow"><b>{target(w, lang, accent)}</b> <span className="muted sm">· {native(w, lang, accent)}</span></span>
              <StrengthBar s={w.s} />
              <span className="tiny" style={{ fontWeight: 800, color: 'var(--teal)', minWidth: 74, textAlign: 'right' }}>{t('lv' + levelOf(w.s))}</span>
            </div>
          ))}
        </div>
      </div>
      {!premium && (
        <div className="adslot">
          <span className="tag">{t('adLabel')}</span>
          <span className="grow tiny muted" style={{ fontWeight: 700 }}>{t('adNote')}</span>
          <button className="link" style={{ fontSize: 12, textAlign: 'right' }} onClick={openPremium}>
            {t('goPremium')}<br /><span className="muted">{t('premiumOnce')}</span>
          </button>
        </div>
      )}
      <div className="col" style={{ gap: 12, marginTop: 'auto' }}>
        <button className="btn primary" onClick={() => go('games')}>{t('playAgain')}</button>
        <button className="btn ghost" onClick={() => leave('home')}>{t('backHome')}</button>
      </div>
    </div>
  );
}

export function AdBreak() {
  const { t, go, route, openPremium } = useApp();
  const [left, setLeft] = useState(5);
  useEffect(() => {
    if (left <= 0) return;
    const id = setTimeout(() => setLeft((l) => l - 1), 1000);
    return () => clearTimeout(id);
  }, [left]);
  return (
    <div className="adscreen" data-screen-label="Ad break (between sessions)">
      <div className="row between">
        <span className="tiny" style={{ fontWeight: 800, letterSpacing: '.08em', textTransform: 'uppercase', color: '#9fb0c2' }}>{t('adLabel')}</span>
        <button className="btn small" style={{ background: left > 0 ? '#243344' : '#fff', color: left > 0 ? '#9fb0c2' : 'var(--ink)' }}
          disabled={left > 0} onClick={() => go(route.next || 'home')}>
          {left > 0 ? t('adSkip', { n: left }) : t('adClose')}
        </button>
      </div>
      <div className="striped">{t('adPlaceholder')}</div>
      <button className="btn" style={{ background: '#fff', color: 'var(--ink)' }} onClick={openPremium}>
        ★ {t('goPremium')} · {t('premiumOnce')}
      </button>
    </div>
  );
}

export function PremiumSheet({ onClose }) {
  const { t, setPremium, toast, route, go } = useApp();
  const perks = [['🆚', 'pr1', 'pr1d'], ['🚫', 'pr2', 'pr2d'], ['✨', 'pr3', 'pr3d']];
  return (
    <Sheet onClose={onClose}>
      <span className="eyebrow" style={{ color: 'var(--orange)' }}>★ Premium</span>
      <h2 style={{ fontSize: 24 }}>{t('prTitle')}</h2>
      <p className="muted sm">{t('prSub')}</p>
      <div className="col" style={{ gap: 10 }}>
        {perks.map(([ic, k, d]) => (
          <div key={k} className="perk">
            <span className="perk-ic">{ic}</span>
            <span className="grow"><b>{t(k)}</b><br /><span className="muted sm">{t(d)}</span></span>
          </div>
        ))}
      </div>
      <button className="btn primary" onClick={() => {
        setPremium(true);
        onClose();
        toast(t('prDone'));
        if (route.name === 'ad') go(route.next || 'home');
      }}>{t('prBuy')}</button>
      <div className="row between">
        <span className="tiny muted">{t('prDemo')}</span>
        <button className="link tiny" onClick={() => toast(t('prDemo'))}>{t('restore')}</button>
      </div>
    </Sheet>
  );
}
