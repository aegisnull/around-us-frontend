import { Api } from './api';
import { AUTH_BASE_URL } from './constants';

class Auth extends Api {
  register(user) {
    return this._request('/signup', {
      method: 'POST',
      body: JSON.stringify({
        email: user.email,
        password: user.password,
      }),
    });
  }

  authenticate(user) {
    return this._request('/signin', {
      method: 'POST',
      body: JSON.stringify({
        email: user.email,
        password: user.password,
      }),
    });
  }

  validateToken(token) {
    return this._request('/users/me', {
      method: 'GET',
      headers: { Authorization: `Bearer ${token}` },
    });
  }
}

const auth = new Auth({
  baseUrl: AUTH_BASE_URL,
  headers: { 'Content-Type': 'application/json' },
});

export default auth;
