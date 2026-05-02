document.addEventListener('DOMContentLoaded', async () => {
  if (!ensureAuth(['admin'])) return;

  const modalElements = document.querySelectorAll('.modal');
  const modalInstances = M.Modal.init(modalElements);
  const usersTableBody = document.getElementById('usersTableBody');
  const detailContent = document.getElementById('userDetailContent');

  try {
    const users = await apiFetch('/api/users');
    if (!users) return;

    if (users.length === 0) {
      usersTableBody.innerHTML = '<tr><td colspan="7" class="center-align">No hay usuarios registrados.</td></tr>';
      return;
    }

    usersTableBody.innerHTML = users.map(user => `
      <tr>
        <td>${user.name} ${user.lastName}</td>
        <td>${user.email}</td>
        <td>${user.phoneNumber}</td>
        <td>${user.age ?? '-'}</td>
        <td>${user.roles.map(role => `<span class="chip">${role}</span>`).join('')}</td>
        <td>${formatDate(user.createdAt)}</td>
        <td>
          <button class="btn-small blue darken-3 view-user" data-id="${user.id}">
            <i class="material-icons left">visibility</i>Ver
          </button>
        </td>
      </tr>
    `).join('');

    document.querySelectorAll('.view-user').forEach(button => {
      button.addEventListener('click', async () => {
        try {
          const user = await apiFetch(`/api/users/${button.dataset.id}`);
          if (!user) return;

          detailContent.innerHTML = `
            <ul class="collection">
              <li class="collection-item"><strong>ID:</strong> ${user.id}</li>
              <li class="collection-item"><strong>Nombre:</strong> ${user.name} ${user.lastName}</li>
              <li class="collection-item"><strong>Email:</strong> ${user.email}</li>
              <li class="collection-item"><strong>Teléfono:</strong> ${user.phoneNumber}</li>
              <li class="collection-item"><strong>Nacimiento:</strong> ${formatDate(user.birthdate)}</li>
              <li class="collection-item"><strong>Edad:</strong> ${user.age ?? '-'} años</li>
              <li class="collection-item"><strong>Roles:</strong> ${user.roles.join(', ')}</li>
              <li class="collection-item"><strong>Dirección:</strong> ${user.address || '-'}</li>
              <li class="collection-item"><strong>URL perfil:</strong> ${user.url_profile || '-'}</li>
              <li class="collection-item"><strong>Creado:</strong> ${formatDate(user.createdAt)}</li>
              <li class="collection-item"><strong>Actualizado:</strong> ${formatDate(user.updatedAt)}</li>
            </ul>
          `;

          modalInstances[0].open();
        } catch (error) {
          showToast(error.message, 'red darken-2');
        }
      });
    });
  } catch (error) {
    usersTableBody.innerHTML = '<tr><td colspan="7" class="red-text">Error al cargar usuarios.</td></tr>';
    showToast(error.message, 'red darken-2');
  }
});
