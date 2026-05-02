import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import userRepository from '../repositories/UserRepository.js';
import roleRepository from '../repositories/RoleRepository.js';

const PASSWORD_REGEX = /^(?=.*[A-Z])(?=.*\d)(?=.*[#$%&*@]).{8,}$/;
const VALID_ROLES = ['user', 'admin'];

function validateRequiredUserFields(payload) {
  const required = ['name', 'lastName', 'phoneNumber', 'birthdate', 'email', 'password'];
  const missing = required.filter(field => !payload[field]);

  if (missing.length > 0) {
    const err = new Error(`Campos requeridos faltantes: ${missing.join(', ')}`);
    err.status = 400;
    throw err;
  }

  if (!PASSWORD_REGEX.test(payload.password)) {
    const err = new Error('La contraseña debe tener mínimo 8 caracteres, 1 mayúscula, 1 número y 1 caracter especial (# $ % & * @)');
    err.status = 400;
    throw err;
  }
}

function sanitizeRoles(roles = ['user']) {
  if (!Array.isArray(roles) || roles.length === 0) return ['user'];
  const cleanRoles = roles.filter(role => VALID_ROLES.includes(role));
  return cleanRoles.length ? [...new Set(cleanRoles)] : ['user'];
}

class AuthService {
  async signUp({ email, password, name, lastName, phoneNumber, birthdate, url_profile = '', address = '', adress = '', roles = ['user'] }) {
    validateRequiredUserFields({ email, password, name, lastName, phoneNumber, birthdate });

    const existing = await userRepository.findByEmail(email);
    if (existing) {
      const err = new Error('El email ya se encuentra en uso');
      err.status = 400;
      throw err;
    }

    const saltRounds = parseInt(process.env.BCRYPT_SALT_ROUNDS ?? '10', 10);
    const hashed = await bcrypt.hash(password, saltRounds);

    const roleDocs = [];
    for (const roleName of sanitizeRoles(roles)) {
      let roleDoc = await roleRepository.findByName(roleName);
      if (!roleDoc) roleDoc = await roleRepository.create({ name: roleName });
      roleDocs.push(roleDoc._id);
    }

    const user = await userRepository.create({
      email,
      password: hashed,
      name,
      lastName,
      phoneNumber,
      birthdate,
      url_profile,
      address: address || adress,
      roles: roleDocs
    });

    return {
      id: user._id,
      email: user.email,
      name: user.name,
      lastName: user.lastName
    };
  }

  async signIn({ email, password }) {
    const user = await userRepository.findByEmail(email);
    if (!user) {
      const err = new Error('Credenciales inválidas');
      err.status = 401;
      throw err;
    }

    const ok = await bcrypt.compare(password, user.password);
    if (!ok) {
      const err = new Error('Credenciales inválidas');
      err.status = 401;
      throw err;
    }

    const roles = user.roles.map(r => r.name);
    const token = jwt.sign(
      {
        sub: user._id,
        email: user.email,
        roles
      },
      process.env.JWT_SECRET,
      {
        expiresIn: process.env.JWT_EXPIRES_IN || '1h'
      }
    );

    return {
      token,
      user: {
        id: user._id,
        email: user.email,
        name: user.name,
        lastName: user.lastName,
        roles
      }
    };
  }
}

export default new AuthService();
