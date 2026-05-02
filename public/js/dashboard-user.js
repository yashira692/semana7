document.addEventListener('DOMContentLoaded', async () => {
  if (!ensureAuth(['user', 'admin'])) return;

  const container = document.getElementById('userDashboard');

  try {
    const user = await apiFetch('/api/users/me');
    if (!user) return;

    const image = user.url_profile || `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name + ' ' + user.lastName)}&background=1565c0&color=fff`;

    container.innerHTML = `
      <div class="col s12 m5">
        <div class="card rounded-card z-depth-2 center-align">
          <div class="card-content">
            <img class="circle responsive-img profile-img" src="${image}" alt="Foto de perfil">
            <h5>${user.name} ${user.lastName}</h5>
            <p class="chip blue white-text">${user.roles.join(', ')}</p>
          </div>
        </div>
      </div>
      <div class="col s12 m7">
        <div class="card rounded-card z-depth-2">
          <div class="card-content">
            <span class="card-title">Datos del usuario</span>
            <ul class="collection">
              <li class="collection-item"><strong>Email:</strong> ${user.email}</li>
              <li class="collection-item"><strong>Teléfono:</strong> ${user.phoneNumber}</li>
              <li class="collection-item"><strong>Fecha de nacimiento:</strong> ${formatDate(user.birthdate)}</li>
              <li class="collection-item"><strong>Edad:</strong> ${user.age ?? '-'} años</li>
              <li class="collection-item"><strong>Dirección:</strong> ${user.address || '-'}</li>
              <li class="collection-item"><strong>Fecha de registro:</strong> ${formatDate(user.createdAt)}</li>
            </ul>
            <a class="btn blue darken-3" href="/profile"><i class="material-icons left">edit</i>Editar mi perfil</a>
          </div>
        </div>
      </div>
    `;
  } catch (error) {
    showToast(error.message, 'red darken-2');
  }
});
