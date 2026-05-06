const TOKEN_KEY = 'flashcard_token';
const USER_KEY = 'flashcard_user';

export function getStoredSession() {
  const token = localStorage.getItem(TOKEN_KEY);
  const user = localStorage.getItem(USER_KEY);

  try {
    return {
      token,
      user: user ? JSON.parse(user) : null
    };
  } catch {
    clearSession();
    return { token: null, user: null };
  }
}

export function saveSession({ token, user }) {
  localStorage.setItem(TOKEN_KEY, token);
  localStorage.setItem(USER_KEY, JSON.stringify(user));
}

export function clearSession() {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
}
