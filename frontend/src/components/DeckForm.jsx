import React, { useState } from 'react';

export function DeckForm({ deck, onCancel, onSave }) {
  const [form, setForm] = useState({
    title: deck?.title || '',
    description: deck?.description || ''
  });
  const [error, setError] = useState('');

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');
    try {
      await onSave(form, deck?._id);
      onCancel();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <section className="form-panel">
      <h1>{deck ? 'Edit Deck' : 'Create Deck'}</h1>
      <form className="stack-form" onSubmit={handleSubmit}>
        <label>
          Title
          <input
            value={form.title}
            onChange={(event) => setForm({ ...form, title: event.target.value })}
            maxLength={120}
            required
          />
        </label>
        <label>
          Description
          <textarea
            value={form.description}
            onChange={(event) => setForm({ ...form, description: event.target.value })}
            maxLength={500}
            rows={4}
          />
        </label>
        {error && <p className="alert">{error}</p>}
        <div className="button-row">
          <button className="primary-button" type="submit">
            Save
          </button>
          <button className="ghost-button" onClick={onCancel} type="button">
            Cancel
          </button>
        </div>
      </form>
    </section>
  );
}
