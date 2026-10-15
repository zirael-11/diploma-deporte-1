import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { getQuizResult, quizQuestions, quizRoles } from './lockerQuiz';
import modric from '../assets/images/locker/modric.png';
import neymar from '../assets/images/locker/neymar.png';
import ronaldo from '../assets/images/locker/ronaldo.png';
import akinfeev from '../assets/images/locker/akinfeev.png';

const players = {
  playmaker: { image: modric, key: 'locker.modric' },
  dribbler: { image: neymar, key: 'locker.neymar' },
  striker: { image: ronaldo, key: 'locker.ronaldo' },
  goalkeeper: { image: akinfeev, key: 'locker.akinfeev' },
};

export default function LockerRoom() {
  const { t } = useTranslation();
  const [mode, setMode] = useState('intro');
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState([]);
  const heading = useRef(null);
  const focusNeeded = useRef(false);
  useEffect(() => {
    if (focusNeeded.current) { heading.current?.focus({ preventScroll: true }); focusNeeded.current = false; }
  }, [mode, step]);
  const move = action => { focusNeeded.current = true; action(); };
  const start = () => move(() => { setMode('quiz'); setStep(0); setAnswers([]); });
  const result = mode === 'result' ? getQuizResult(answers) : null;
  const question = quizQuestions[step];
  return <section className="locker-room" aria-labelledby="locker-title">
    <div className="locker-room-heading"><span className="locker-eyebrow">DEPORTE · {t('locker.club')}</span><h2 id="locker-title">{t('locker.title')}</h2><p>{t('locker.subtitle')}</p></div>
    <div className={`locker-panel locker-panel-${mode}`}>
      {mode === 'intro' && <>
        <div className="locker-copy"><span className="locker-label">{t('locker.short', { count: quizQuestions.length })}</span><h3>{t('locker.invite')}</h3><p>{t('locker.intro', { count: quizQuestions.length })}</p>
          <button type="button" className="locker-primary" onClick={start}>{t('locker.start')} <span aria-hidden="true">↗</span></button><small>{t('locker.note')}</small>
        </div>
        <div className="locker-lineup">{quizRoles.map(role => <figure key={role} tabIndex={0} aria-label={`${t(players[role].key)} — ${t(`locker.role.${role}`)}`}><img src={players[role].image} alt={t(players[role].key)} loading="lazy" width="1024" height="1536" /><figcaption><strong>{t(players[role].key)}</strong><span>{t(`locker.role.${role}`)}</span></figcaption></figure>)}</div>
      </>}
      {mode === 'quiz' && <div className="locker-question">
        <div className="locker-progress"><span>{t('locker.progress', { current: step + 1, total: quizQuestions.length })}</span><div className="locker-progress-track" aria-hidden="true"><span style={{ width: `${(step + 1) / quizQuestions.length * 100}%` }} /></div></div>
        <h3 ref={heading} tabIndex={-1}>{t(question.key)}</h3>
        <fieldset><legend className="locker-sr-only">{t(question.key)}</legend>
          {question.roles.map((role, number) => <label key={role} className={`locker-answer ${answers[step] === role ? 'is-selected' : ''}`}>
            <input type="radio" name={`locker-question-${step}`} value={role} checked={answers[step] === role} onChange={() => setAnswers(previous => { const next = [...previous]; next[step] = role; return next; })} />
            <span className="locker-answer-letter" aria-hidden="true">{String.fromCharCode(65 + number)}</span><span>{t(`${question.key}.${role}`)}</span>
          </label>)}
        </fieldset>
        <div className="locker-controls"><button type="button" className="locker-secondary" onClick={() => move(() => { if (step === 0) setMode('intro'); else setStep(value => value - 1); })}>{t('locker.back')}</button>
          <button type="button" className="locker-primary" disabled={!answers[step]} onClick={() => move(() => { if (step === quizQuestions.length - 1) setMode('result'); else setStep(value => value + 1); })}>{t(step === quizQuestions.length - 1 ? 'locker.finish' : 'locker.next')}</button>
        </div>
      </div>}
      {mode === 'result' && <>
        <div className="locker-copy"><span className="locker-label">{t('locker.result')}</span><h3 ref={heading} tabIndex={-1}>{t(`locker.result.${result}`)}</h3><p>{t(`locker.joke.${result}`)}</p><p className="locker-player-match">{t('locker.match', { name: t(players[result].key) })}</p>
          <div className="locker-result-actions"><Link to="/catalog" className="locker-primary">{t('locker.catalog')} <span aria-hidden="true">↗</span></Link><button type="button" className="locker-secondary" onClick={start}>{t('locker.again')}</button></div><small>{t('locker.note')}</small>
        </div>
        <div className="locker-result-player"><img src={players[result].image} alt={t(players[result].key)} width="1024" height="1536" /></div>
      </>}
    </div>
  </section>;
}
