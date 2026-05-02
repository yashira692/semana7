document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('signInForm');

  form.addEventListener('submit', async event => {
    event.preventDefault();

    const email = form.email.value.trim();
    const password = form.password.value;

    try {
      const response = await fetch('/api/auth/signIn', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'No se pudo iniciar sesión');
      }

      setToken(data.token);
      const roles = data.user?.roles || getUserRoles();
      showToast('Sesión iniciada correctamente');

      setTimeout(() => {
        if (roles.includes('admin')) {
          window.location.href = '/dashboard/admin';
        } else {
          window.location.href = '/dashboard/user';
        }
      }, 500);
    } catch (error) {
      showToast(error.message, 'red darken-2');
    }
  });
});
