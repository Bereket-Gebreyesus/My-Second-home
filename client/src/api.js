const API = '/api';

function getToken() {
  return localStorage.getItem('msh_token');
}

async function request(path, options = {}) {
  const headers = {
    ...(options.body instanceof FormData ? {} : { 'Content-Type': 'application/json' }),
    ...(options.headers || {}),
  };
  const token = getToken();
  if (token) headers.Authorization = `Bearer ${token}`;

  const res = await fetch(`${API}${path}`, { ...options, headers });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.message || 'Something went wrong');
  }
  return data;
}

export const api = {
  register: (body) => request('/auth/register', { method: 'POST', body: JSON.stringify(body) }),
  login: (body) => request('/auth/login', { method: 'POST', body: JSON.stringify(body) }),
  me: () => request('/auth/me'),
  updateMe: (body) => request('/auth/me', { method: 'PUT', body: JSON.stringify(body) }),
  toggleFavorite: (id) => request(`/auth/favorites/${id}`, { method: 'POST' }),

  getListings: (params = {}) => {
    const qs = new URLSearchParams(
      Object.entries(params).filter(([, v]) => v !== '' && v !== undefined && v !== null)
    ).toString();
    return request(`/listings${qs ? `?${qs}` : ''}`);
  },
  getListing: (id) => request(`/listings/${id}`),
  getCities: () => request('/listings/meta/cities'),
  getMine: () => request('/listings/mine'),
  getFavorites: () => request('/listings/favorites'),
  createListing: (body) => request('/listings', { method: 'POST', body: JSON.stringify(body) }),
  updateListing: (id, body) =>
    request(`/listings/${id}`, { method: 'PUT', body: JSON.stringify(body) }),
  deleteListing: (id) => request(`/listings/${id}`, { method: 'DELETE' }),

  getMessages: () => request('/messages'),
  sendMessage: (body) => request('/messages', { method: 'POST', body: JSON.stringify(body) }),
  markRead: (id) => request(`/messages/${id}/read`, { method: 'PATCH' }),

  unreadCount: () => request('/messages/unread-count'),

  getSavedSearches: () => request('/searches'),
  saveSearch: (body) => request('/searches', { method: 'POST', body: JSON.stringify(body) }),
  deleteSearch: (id) => request(`/searches/${id}`, { method: 'DELETE' }),

  uploadStatus: () => request('/uploads/status'),
  uploadImages: (files) => {
    const formData = new FormData();
    [...files].forEach((file) => formData.append('images', file));
    return request('/uploads', { method: 'POST', body: formData });
  },
};

export function formatRent(n) {
  return new Intl.NumberFormat('en-NL', {
    style: 'currency',
    currency: 'EUR',
    maximumFractionDigits: 0,
  }).format(n);
}

export function formatDate(d) {
  return new Date(d).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export function propertyLabel(type) {
  const map = { room: 'Room', studio: 'Studio', apartment: 'Apartment', house: 'House' };
  return map[type] || type;
}

export function termLabel(term) {
  const map = { short: 'Short stay', long: 'Long stay', flexible: 'Flexible' };
  return map[term] || '';
}
