import React, { useState } from 'react';

export function FlashcardForm({ card, onCancel, onSave }) {
  const [form, setForm] = useState({
    question: card?.question || '',
    answer: card?.answer || ''
  });
  const [error, setError] = useState('');

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');
    try {
      await onSave(form, card?._id);
      onCancel();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <form className="inline-editor" onSubmit={handleSubmit}>
      <label>
        Question
        <textarea
          value={form.question}
          onChange={(event) => setForm({ ...form, question: event.target.value })}
          rows={3}
          required
        />
      </label>
      <label>
        Answer
        <textarea
          value={form.answer}
          onChange={(event) => setForm({ ...form, answer: event.target.value })}
          rows={3}
          required
        />
      </label>
      {error && <p className="alert">{error}</p>}
      <div className="button-row">
        <button className="primary-button" type="submit">
          Save card
        </button>
        <button className="ghost-button" onClick={onCancel} type="button">
          Cancel
        </button>
      </div>
    </form>
  );
}
