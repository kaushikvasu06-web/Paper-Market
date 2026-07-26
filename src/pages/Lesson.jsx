// Single lesson: prose sections followed by a quiz with explanations.

import { useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { LESSONS } from '../data/lessons';
import { useStore } from '../lib/store';

export default function Lesson() {
  const { id } = useParams();
  const { state, dispatch } = useStore();
  const lesson = LESSONS.find((l) => l.id === id);
  const [answers, setAnswers] = useState({});
  const [checked, setChecked] = useState(false);

  if (!lesson) return <Navigate to="/learn" replace />;
  const next = LESSONS.find((l) => l.n === lesson.n + 1);
  const score = lesson.quiz.reduce((a, q, i) => a + (answers[i] === q.answer ? 1 : 0), 0);
  const allAnswered = lesson.quiz.every((_, i) => answers[i] != null);

  function check() {
    setChecked(true);
    dispatch({ type: 'LESSON_DONE', id: lesson.id, score, total: lesson.quiz.length });
    setTimeout(() => document.getElementById('quiz-result')?.scrollIntoView({ behavior: 'smooth' }), 50);
  }

  return (
    <div className="page lesson-page">
      <p className="crumbs">
        <Link to="/learn">← All lessons</Link>
        <span className="mono"> Lesson {String(lesson.n).padStart(2, '0')} of {String(LESSONS.length).padStart(2, '0')}</span>
      </p>
      <article className="lesson-article">
        <h1 className="serif">{lesson.title}</h1>
        <p className="lesson-tagline">{lesson.tagline} · {lesson.minutes} min read</p>

        {lesson.sections.map((s) => (
          <section key={s.h}>
            <h2 className="serif">{s.h}</h2>
            {s.p.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </section>
        ))}

        <section className="quiz card">
          <h2 className="serif">Check yourself</h2>
          {lesson.quiz.map((q, qi) => (
            <fieldset key={qi} className="quiz-q">
              <legend>
                {qi + 1}. {q.q}
              </legend>
              {q.options.map((opt, oi) => {
                const chosen = answers[qi] === oi;
                let cls = '';
                if (checked) {
                  if (oi === q.answer) cls = 'correct';
                  else if (chosen) cls = 'wrong';
                }
                return (
                  <label key={oi} className={`quiz-opt ${chosen ? 'chosen' : ''} ${cls}`}>
                    <input
                      type="radio"
                      name={`q${qi}`}
                      checked={chosen}
                      disabled={checked}
                      onChange={() => setAnswers((a) => ({ ...a, [qi]: oi }))}
                    />
                    <span>{opt}</span>
                  </label>
                );
              })}
              {checked && <p className="quiz-why">{q.why}</p>}
            </fieldset>
          ))}

          {!checked ? (
            <button className="btn-primary" disabled={!allAnswered} onClick={check}>
              Check answers
            </button>
          ) : (
            <div id="quiz-result" className="quiz-result">
              <p className="serif">
                {score}/{lesson.quiz.length} correct{score === lesson.quiz.length ? ' — perfect.' : score >= 2 ? ' — solid.' : ' — worth a re-read.'}
              </p>
              <div className="quiz-actions">
                <button className="btn-ghost" onClick={() => { setChecked(false); setAnswers({}); }}>
                  Retry quiz
                </button>
                {next ? (
                  <Link className="btn-primary" to={`/learn/${next.id}`} onClick={() => { setChecked(false); setAnswers({}); }}>
                    Next: {next.title} →
                  </Link>
                ) : (
                  <Link className="btn-primary" to="/">
                    Curriculum complete — go trade →
                  </Link>
                )}
              </div>
            </div>
          )}
        </section>
      </article>
    </div>
  );
}
