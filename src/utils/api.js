import { API_BASE_URL, API_TOKEN } from './constants';

export class Api {
  constructor({ baseUrl, headers }) {
    this._baseUrl = baseUrl;
    this._headers = headers;
  }

  _checkResponse(res) {
    if (res.ok) {
      return res.json();
    }
    return Promise.reject(new Error(`Error ${res.status}`));
  }

  _request(path, { headers, ...options } = {}) {
    return fetch(`${this._baseUrl}${path}`, {
      ...options,
      headers: {
        ...this._headers,
        ...headers,
      },
    }).then((res) => this._checkResponse(res));
  }

  getUserInfo() {
    return this._request('/users/me', { method: 'GET' });
  }

  getInitialCards() {
    return this._request('/cards', { method: 'GET' });
  }

  changeLikeCardStatus(cardId, isLiked) {
    return this._request(`/cards/likes/${cardId}`, {
      method: isLiked ? 'PUT' : 'DELETE',
    });
  }

  deleteCard(cardId) {
    return this._request(`/cards/${cardId}`, { method: 'DELETE' });
  }

  setUserInfo({ name, about }) {
    return this._request('/users/me', {
      method: 'PATCH',
      body: JSON.stringify({ name, about }),
    });
  }

  setUserAvatar({ avatar }) {
    return this._request('/users/me/avatar', {
      method: 'PATCH',
      body: JSON.stringify({ avatar }),
    });
  }

  addCard({ name, link }) {
    return this._request('/cards', {
      method: 'POST',
      body: JSON.stringify({ name, link }),
    });
  }
}

const api = new Api({
  baseUrl: API_BASE_URL,
  headers: {
    authorization: API_TOKEN,
    'Content-Type': 'application/json',
  },
});

export default api;
