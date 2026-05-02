document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('signUpForm');

  form.addEventListener('submit', async event => {
    event.preventDefault();

    const payload = {
      name: form.name.value.trim(),
      lastName: form.lastName.value.trim(),
      phoneNumber: form.phoneNumber.value.trim(),
      birthdate: form.birthdate.value,
      email: form.email.value.trim(),
      password: form.password.value,
      url_profile: form.url_profile.value.trim(),
      address: form.address.value.trim(),
      roles: ['user']
    };

    try {
      const response = await fetch('/api/auth/signUp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'No se pudo registrar el usuario');
      }

      showToast('Usuario registrado. Ahora inicia sesión.');
      setTimeout(() => window.location.href = '/signIn', 700);
    } catch (error) {
      showToast(error.message, 'red darken-2');
    }
  });
});
