import userRepository from '../repositories/UserRepository.js';

const PROFILE_FIELDS = ['name', 'lastName', 'phoneNumber', 'birthdate', 'url_profile', 'address'];

function calculateAge(birthdate) {
  if (!birthdate) return null;
  const today = new Date();
  const birth = new Date(birthdate);
  let age = today.getFullYear() - birth.getFullYear();
  const monthDiff = today.getMonth() - birth.getMonth();
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
    age -= 1;
  }
  return age;
}

function formatUser(user) {
  return {
    id: user._id,
    email: user.email,
    name: user.name,
    lastName: user.lastName,
    phoneNumber: user.phoneNumber,
    birthdate: user.birthdate,
    age: calculateAge(user.birthdate),
    url_profile: user.url_profile,
    address: user.address,
    roles: user.roles.map(r => r.name),
    createdAt: user.createdAt,
    updatedAt: user.updatedAt
  };
}

class UserService {
  async getAll() {
    const users = await userRepository.getAll();
    return users.map(formatUser);
  }

  async getById(id) {
    const user = await userRepository.findById(id);
    if (!user) {
      const err = new Error('Usuario no encontrado');
      err.status = 404;
      throw err;
    }
    return formatUser(user);
  }

  async updateProfile(id, payload) {
    const data = {};

    for (const field of PROFILE_FIELDS) {
      if (Object.prototype.hasOwnProperty.call(payload, field)) {
        data[field] = payload[field];
      }
    }

    // Compatibilidad por si se envía "adress" desde algún formulario antiguo.
    if (Object.prototype.hasOwnProperty.call(payload, 'adress')) {
      data.address = payload.adress;
    }

    const user = await userRepository.updateProfile(id, data);
    if (!user) {
      const err = new Error('Usuario no encontrado');
      err.status = 404;
      throw err;
    }

    return formatUser(user);
  }
}

export default new UserService();
