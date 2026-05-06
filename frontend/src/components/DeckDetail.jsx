import { ArrowLeft, Pencil, Play, Plus, Trash2 } from 'lucide-react';
import React, { useState } from 'react';
import { DeckForm } from './DeckForm.jsx';
import { FlashcardForm } from './FlashcardForm.jsx';

export function DeckDetail({
  deck,
  cards,
  progress,
  onBack,
  onDeleteDeck,
  onSaveDeck,
  onSaveCard,
  onDeleteCard,
  onStudy
}) {
  const [editingDeck, setEditingDeck] = useState(false);
  const [creatingCard, setCreatingCard] = useState(false);
  const [editingCardId, setEditingCardId] = useState(null);

  if (editingDeck) {
    return <DeckForm deck={deck} onCancel={() => setEditingDeck(false)} onSave={onSaveDeck} />;
  }

  return (
    <>
      <section className="deck-detail-header">
        <button className="ghost-icon-button" onClick={onBack} type="button" aria-label="Back to decks" title="Back">
          <ArrowLeft size={19} />
        </button>
        <div>
          <h1>{deck.title}</h1>
          <p>{deck.description || 'No description yet.'}</p>
        </div>
        <div className="detail-actions">
          <button className="primary-button" disabled={!cards.length} onClick={onStudy} type="button">
            <Play size={17} />
            Study
          </button>
          <button className="icon-button" onClick={() => setEditingDeck(true)} type="button" aria-label="Edit deck" title="Edit deck">
            <Pencil size={17} />
          </button>
          <button
            className="danger-icon-button"
            onClick={() => onDeleteDeck(deck._id)}
            type="button"
            aria-label="Delete deck"
            title="Delete deck"
          >
            <Trash2 size={17} />
          </button>
        </div>
      </section>

      <section className="progress-strip">
        <span>{cards.length} total cards</span>
        <span>{progress?.completedCards || 0} completed</span>
        <span>{progress?.correctCards || 0} correct</span>
      </section>

      <section className="cards-section">
        <div className="section-title-row">
          <h2>Flashcards</h2>
          <button className="primary-button" onClick={() => setCreatingCard(true)} type="button">
            <Plus size={17} />
            Add card
          </button>
        </div>

        {creatingCard && <FlashcardForm onCancel={() => setCreatingCard(false)} onSave={onSaveCard} />}

        <div className="card-list">
          {cards.map((card) => (
            <article className="flashcard-row" key={card._id}>
              {editingCardId === card._id ? (
                <FlashcardForm card={card} onCancel={() => setEditingCardId(null)} onSave={onSaveCard} />
              ) : (
                <>
                  <div>
                    <h3>{card.question}</h3>
                    <p>{card.answer}</p>
                  </div>
                  <div className="row-actions">
                    <button className="icon-button" onClick={() => setEditingCardId(card._id)} type="button" aria-label="Edit card" title="Edit card">
                      <Pencil size={16} />
                    </button>
                    <button className="danger-icon-button" onClick={() => onDeleteCard(card._id)} type="button" aria-label="Delete card" title="Delete card">
                      <Trash2 size={16} />
                    </button>
                  </div>
                </>
              )}
            </article>
          ))}
          {!cards.length && <p className="empty">This deck is ready for its first flashcard.</p>}
        </div>
      </section>
    </>
  );
}
