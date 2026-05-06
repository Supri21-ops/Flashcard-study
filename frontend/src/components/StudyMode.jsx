import { ArrowLeft, Check, RotateCcw, X } from 'lucide-react';
import React, { useMemo, useState } from 'react';

export function StudyMode({ deck, cards, progress, onClose, onSaveProgress }) {
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [correct, setCorrect] = useState(progress?.correctCards || 0);
  const [completed, setCompleted] = useState(progress?.completedCards || 0);
  const [studied, setStudied] = useState(progress?.totalStudied || 0);
  const [sessionDone, setSessionDone] = useState(false);

  const card = cards[index];
  const percent = useMemo(() => Math.round(((index + (sessionDone ? 1 : 0)) / cards.length) * 100), [index, sessionDone, cards.length]);

  async function recordAnswer(wasCorrect) {
    const nextCompleted = Math.min(completed + 1, cards.length);
    const nextCorrect = correct + (wasCorrect ? 1 : 0);
    const nextStudied = studied + 1;
    setCompleted(nextCompleted);
    setCorrect(nextCorrect);
    setStudied(nextStudied);

    if (index >= cards.length - 1) {
      setSessionDone(true);
      await onSaveProgress({ completedCards: nextCompleted, correctCards: nextCorrect, totalStudied: nextStudied });
      return;
    }

    setIndex(index + 1);
    setFlipped(false);
    await onSaveProgress({ completedCards: nextCompleted, correctCards: nextCorrect, totalStudied: nextStudied });
  }

  function restart() {
    setIndex(0);
    setFlipped(false);
    setSessionDone(false);
    setCompleted(0);
    setCorrect(0);
  }

  if (!cards.length) {
    return (
      <main className="study-shell">
        <button className="ghost-button" onClick={onClose} type="button">
          Back
        </button>
        <p className="empty">Add cards before studying this deck.</p>
      </main>
    );
  }

  return (
    <main className="study-shell">
      <header className="study-header">
        <button className="ghost-icon-button" onClick={onClose} type="button" aria-label="Back to deck" title="Back">
          <ArrowLeft size={20} />
        </button>
        <div>
          <h1>{deck.title}</h1>
          <p>
            Card {Math.min(index + 1, cards.length)} of {cards.length}
          </p>
        </div>
      </header>

      <div className="progress-bar" aria-label={`${percent}% complete`}>
        <span style={{ width: `${percent}%` }} />
      </div>

      {sessionDone ? (
        <section className="study-result">
          <h2>Session complete</h2>
          <p>
            Score: {correct} / {cards.length}
          </p>
          <div className="button-row centered">
            <button className="primary-button" onClick={restart} type="button">
              <RotateCcw size={18} />
              Restart
            </button>
            <button className="ghost-button" onClick={onClose} type="button">
              Deck view
            </button>
          </div>
        </section>
      ) : (
        <>
          <button className={`study-card ${flipped ? 'flipped' : ''}`} onClick={() => setFlipped(!flipped)} type="button">
            <span>{flipped ? card.answer : card.question}</span>
            <small>{flipped ? 'Answer' : 'Question'}</small>
          </button>

          <div className="study-actions">
            <button className="danger-button" onClick={() => recordAnswer(false)} type="button">
              <X size={18} />
              Missed
            </button>
            <button className="success-button" onClick={() => recordAnswer(true)} type="button">
              <Check size={18} />
              Correct
            </button>
          </div>
        </>
      )}
    </main>
  );
}
