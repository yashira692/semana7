import roleRepository from '../repositories/RoleRepository.js';

export default async function seedRoles() {
  const existing = await roleRepository.getAll();
  const names = existing.map(role => role.name);

  if (!names.includes('user')) {
    await roleRepository.create({ name: 'user' });
  }

  if (!names.includes('admin')) {
    await roleRepository.create({ name: 'admin' });
  }

  console.log('Roles verificados: user, admin');
}
