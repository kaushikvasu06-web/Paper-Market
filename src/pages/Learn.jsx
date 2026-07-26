// Learn hub: lesson cards + glossary.

import { Link } from 'react-router-dom';
import { LESSONS } from '../data/lessons';
import { GLOSSARY } from '../data/glossary';
import { useStore } from '../lib/store';

export default function Learn() {
  const { state } = useStore();
  const done = LESSONS.filter((l) => state.lessons[l.id]?.done).length;

  return (
    <div className="page">
      <header className="page-head">
        <div>
          <h1 className="serif">The Curriculum</h1>
          <p className="page-sub">
            Eight short lessons, front to back, take about 40 minutes — and make everything else on
            this site make sense.
          </p>
        </div>
        <div className="learn-progress">
          <span className="mono">{done}/{LESSONS.length}</span>
          <div className="progress">
            <div className="progress-bar" style={{ width: `${(done / LESSONS.length) * 100}%` }} />
          </div>
        </div>
      </header>

      <div className="lesson-grid">
        {LESSONS.map((l) => {
          const prog = state.lessons[l.id];
          return (
            <Link to={`/learn/${l.id}`} key={l.id} className={`card lesson-card ${prog?.done ? 'done' : ''}`}>
              <span className="lesson-no serif">{String(l.n).padStart(2, '0')}</span>
              <h3 className="serif">{l.title}</h3>
              <p>{l.tagline}</p>
              <div className="lesson-meta">
                <span>{l.minutes} min</span>
                {prog?.done && (
                  <span className="lesson-score mono">✓ {prog.score}/{prog.total}</span>
                )}
              </div>
            </Link>
          );
        })}
      </div>

      <section id="glossary">
        <h2 className="rule-title serif">Glossary</h2>
        <div className="glossary">
          {GLOSSARY.map((g) => (
            <div className="gloss-item" key={g.term}>
              <dt>{g.term}</dt>
              <dd>{g.def}</dd>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
