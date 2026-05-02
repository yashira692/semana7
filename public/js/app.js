const TOKEN_KEY = 'auth_token';

function getToken() {
  return sessionStorage.getItem(TOKEN_KEY);
}

function setToken(token) {
  sessionStorage.setItem(TOKEN_KEY, token);
}

function clearSession() {
  sessionStorage.removeItem(TOKEN_KEY);
}

function parseJwt(token) {
  try {
    const base64Url = token.split('.')[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    return JSON.parse(decodeURIComponent(atob(base64).split('').map(c => {
      return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
    }).join('')));
  } catch (error) {
    return null;
  }
}

function getPayload() {
  const token = getToken();
  if (!token) return null;
  return parseJwt(token);
}

function isExpired(payload) {
  if (!payload || !payload.exp) return true;
  return Date.now() >= payload.exp * 1000;
}

function getUserRoles() {
  const payload = getPayload();
  return payload?.roles || [];
}

function showToast(message, classes = 'blue darken-3') {
  if (window.M) {
    M.toast({ html: message, classes });
  } else {
    alert(message);
  }
}

function redirectToSignIn() {
  clearSession();
  window.location.href = '/signIn';
}

function ensureAuth(requiredRoles = []) {
  const token = getToken();
  const payload = getPayload();

  if (!token || !payload || isExpired(payload)) {
    redirectToSignIn();
    return false;
  }

  if (requiredRoles.length > 0) {
    const roles = payload.roles || [];
    const hasRole = roles.some(role => requiredRoles.includes(role));
    if (!hasRole) {
      window.location.href = '/403';
      return false;
    }
  }

  return true;
}

async function apiFetch(url, options = {}) {
  const token = getToken();
  const headers = {
    'Content-Type': 'application/json',
    ...(options.headers || {})
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(url, {
    ...options,
    headers
  });

  if (response.status === 401) {
    redirectToSignIn();
    return null;
  }

  if (response.status === 403) {
    window.location.href = '/403';
    return null;
  }

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.message || 'Ocurrió un error');
  }

  return data;
}

function formatDate(dateValue) {
  if (!dateValue) return '-';
  return new Date(dateValue).toLocaleDateString('es-PE', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  });
}

function toDateInputValue(dateValue) {
  if (!dateValue) return '';
  const date = new Date(dateValue);
  return date.toISOString().split('T')[0];
}

function initNavbar() {
  const sidenavs = document.querySelectorAll('.sidenav');
  if (window.M) M.Sidenav.init(sidenavs);

  const token = getToken();
  const payload = getPayload();
  const logged = token && payload && !isExpired(payload);
  const roles = payload?.roles || [];

  document.querySelectorAll('.auth-only').forEach(el => el.classList.toggle('hide', !logged));
  document.querySelectorAll('.guest-only').forEach(el => el.classList.toggle('hide', logged));
  document.querySelectorAll('.admin-only').forEach(el => el.classList.toggle('hide', !roles.includes('admin')));

  document.querySelectorAll('#logoutBtn, .logoutLink').forEach(link => {
    link.addEventListener('click', event => {
      event.preventDefault();
      clearSession();
      window.location.href = '/signIn';
    });
  });
}

document.addEventListener('DOMContentLoaded', initNavbar);
