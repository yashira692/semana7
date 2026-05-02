import bcrypt from 'bcrypt';
import userRepository from '../repositories/UserRepository.js';
import roleRepository from '../repositories/RoleRepository.js';

export default async function seedUsers() {
  const adminEmail = process.env.ADMIN_EMAIL || 'admin@demo.com';
  const existingAdmin = await userRepository.findByEmail(adminEmail);

  if (existingAdmin) {
    console.log(`Admin existente: ${adminEmail}`);
    return;
  }

  const saltRounds = parseInt(process.env.BCRYPT_SALT_ROUNDS ?? '10', 10);
  const hashedPassword = await bcrypt.hash(process.env.ADMIN_PASSWORD || 'Admin@123', saltRounds);

  const adminRole = await roleRepository.findByName('admin');
  const userRole = await roleRepository.findByName('user');

  await userRepository.create({
    email: adminEmail,
    password: hashedPassword,
    name: process.env.ADMIN_NAME || 'Administrador',
    lastName: process.env.ADMIN_LASTNAME || 'General',
    phoneNumber: process.env.ADMIN_PHONE || '999999999',
    birthdate: new Date(process.env.ADMIN_BIRTHDATE || '1990-01-01'),
    url_profile: 'https://ui-avatars.com/api/?name=Admin&background=1565c0&color=fff',
    address: 'Cuenta semilla creada automáticamente',
    roles: [adminRole._id, userRole._id]
  });

  console.log(`Admin creado: ${adminEmail}`);
}
