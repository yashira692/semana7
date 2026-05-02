document.addEventListener('DOMContentLoaded', async () => {
  if (!ensureAuth(['user', 'admin'])) return;

  const form = document.getElementById('profileForm');
  let currentUser = null;

  function renderUser(user) {
    currentUser = user;
    const image = user.url_profile || `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name + ' ' + user.lastName)}&background=1565c0&color=fff`;

    document.getElementById('profileImage').src = image;
    document.getElementById('profileFullName').textContent = `${user.name} ${user.lastName}`;
    document.getElementById('profileRoles').textContent = user.roles.join(', ');
    document.getElementById('profileAge').textContent = user.age ? `${user.age} años` : '';

    form.name.value = user.name || '';
    form.lastName.value = user.lastName || '';
    form.phoneNumber.value = user.phoneNumber || '';
    form.birthdate.value = toDateInputValue(user.birthdate);
    form.email.value = user.email || '';
    form.url_profile.value = user.url_profile || '';
    form.address.value = user.address || '';

    M.updateTextFields();
  }

  try {
    const user = await apiFetch('/api/users/me');
    if (user) renderUser(user);
  } catch (error) {
    showToast(error.message, 'red darken-2');
  }

  form.addEventListener('submit', async event => {
    event.preventDefault();

    const payload = {
      name: form.name.value.trim(),
      lastName: form.lastName.value.trim(),
      phoneNumber: form.phoneNumber.value.trim(),
      birthdate: form.birthdate.value,
      url_profile: form.url_profile.value.trim(),
      address: form.address.value.trim()
    };

    try {
      const updatedUser = await apiFetch('/api/users/me', {
        method: 'PUT',
        body: JSON.stringify(payload)
      });

      if (updatedUser) {
        renderUser(updatedUser);
        showToast('Perfil actualizado correctamente');
      }
    } catch (error) {
      showToast(error.message, 'red darken-2');
    }
  });
});
