import { BookOpen, LogOut, Plus, Search } from 'lucide-react';
import React, { useEffect, useMemo, useState } from 'react';
import { AuthPage } from './components/AuthPage.jsx';
import { DeckDetail } from './components/DeckDetail.jsx';
import { DeckForm } from './components/DeckForm.jsx';
import { StudyMode } from './components/StudyMode.jsx';
import { apiRequest } from './lib/api.js';
import { clearSession, getStoredSession, saveSession } from './lib/storage.js';

export function App() {
  const stored = getStoredSession();
  const [token, setToken] = useState(stored.token);
  const [user, setUser] = useState(stored.user);
  const [decks, setDecks] = useState([]);
  const [activeDeck, setActiveDeck] = useState(null);
  const [activeCards, setActiveCards] = useState([]);
  const [activeProgress, setActiveProgress] = useState(null);
  const [mode, setMode] = useState('dashboard');
  const [search, setSearch] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const isAuthed = Boolean(token);

  const filteredDecks = useMemo(() => decks, [decks]);

  useEffect(() => {
    if (isAuthed) {
      loadDecks();
    }
  }, [isAuthed]);

  async function handleAuth(endpoint, payload) {
    const session = await apiRequest(`/auth/${endpoint}`, {
      method: 'POST',
      body: payload
    });
    saveSession(session);
    setToken(session.token);
    setUser(session.user);
    setMode('dashboard');
  }

  function logout() {
    clearSession();
    setToken(null);
    setUser(null);
    setDecks([]);
    setActiveDeck(null);
    setMode('dashboard');
  }

  async function loadDecks(query = search) {
    setLoading(true);
    setError('');
    try {
      const data = await apiRequest(`/decks${query ? `?search=${encodeURIComponent(query)}` : ''}`, { token });
      setDecks(data.decks);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function openDeck(deckId) {
    setLoading(true);
    setError('');
    try {
      const data = await apiRequest(`/decks/${deckId}`, { token });
      setActiveDeck(data.deck);
      setActiveCards(data.cards);
      setActiveProgress(data.progress);
      setMode('deck');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function saveDeck(payload, deckId) {
    const data = await apiRequest(deckId ? `/decks/${deckId}` : '/decks', {
      token,
      method: deckId ? 'PUT' : 'POST',
      body: payload
    });
    await loadDecks();
    if (deckId) setActiveDeck(data.deck);
  }

  async function deleteDeck(deckId) {
    await apiRequest(`/decks/${deckId}`, { token, method: 'DELETE' });
    setMode('dashboard');
    setActiveDeck(null);
    await loadDecks();
  }

  async function saveCard(payload, cardId) {
    const path = cardId ? `/decks/${activeDeck._id}/flashcards/${cardId}` : `/decks/${activeDeck._id}/flashcards`;
    await apiRequest(path, { token, method: cardId ? 'PUT' : 'POST', body: payload });
    await openDeck(activeDeck._id);
  }

  async function deleteCard(cardId) {
    await apiRequest(`/decks/${activeDeck._id}/flashcards/${cardId}`, { token, method: 'DELETE' });
    await openDeck(activeDeck._id);
  }

  async function saveProgress(progress) {
    const data = await apiRequest('/progress', {
      token,
      method: 'PUT',
      body: { deckId: activeDeck._id, ...progress }
    });
    setActiveProgress(data.progress);
    await loadDecks();
  }

  if (!isAuthed) {
    return <AuthPage onSubmit={handleAuth} />;
  }

  if (mode === 'study') {
    return (
      <StudyMode
        deck={activeDeck}
        cards={activeCards}
        progress={activeProgress}
        onClose={() => openDeck(activeDeck._id)}
        onSaveProgress={saveProgress}
      />
    );
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <button className="brand" onClick={() => setMode('dashboard')} type="button">
          <BookOpen size={24} />
          <span>Flashcard Study</span>
        </button>
        <div className="topbar-actions">
          <span className="user-chip">{user?.username}</span>
          <button className="icon-button" onClick={logout} type="button" aria-label="Log out" title="Log out">
            <LogOut size={18} />
          </button>
        </div>
      </header>

      <main className="main">
        {error && <p className="alert">{error}</p>}
        {mode === 'dashboard' && (
          <>
            <section className="dashboard-header">
              <div>
                <h1>Your Decks</h1>
                <p>Build sets, study them, and track each pass.</p>
              </div>
              <button className="primary-button" onClick={() => setMode('newDeck')} type="button">
                <Plus size={18} />
                New deck
              </button>
            </section>

            <form
              className="search-row"
              onSubmit={(event) => {
                event.preventDefault();
                loadDecks(search);
              }}
            >
              <Search size={18} />
              <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search decks" />
              <button type="submit">Search</button>
            </form>

            {loading ? (
              <p className="muted">Loading decks...</p>
            ) : (
              <section className="deck-grid">
                {filteredDecks.map((deck) => (
                  <article className="deck-card" key={deck._id}>
                    <button className="deck-card-main" onClick={() => openDeck(deck._id)} type="button">
                      <h2>{deck.title}</h2>
                      <p>{deck.description || 'No description yet.'}</p>
                    </button>
                    <div className="deck-meta">
                      <span>{deck.cardCount} cards</span>
                      <span>{deck.progress?.completedCards || 0} completed</span>
                    </div>
                  </article>
                ))}
                {!filteredDecks.length && <p className="empty">No decks found. Create your first set to begin.</p>}
              </section>
            )}
          </>
        )}

        {mode === 'newDeck' && <DeckForm onCancel={() => setMode('dashboard')} onSave={saveDeck} />}

        {mode === 'deck' && activeDeck && (
          <DeckDetail
            deck={activeDeck}
            cards={activeCards}
            progress={activeProgress}
            onBack={() => setMode('dashboard')}
            onDeleteDeck={deleteDeck}
            onSaveDeck={saveDeck}
            onSaveCard={saveCard}
            onDeleteCard={deleteCard}
            onStudy={() => setMode('study')}
          />
        )}
      </main>
    </div>
  );
}
