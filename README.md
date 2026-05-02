# Express Mongo Auth Lab

Proyecto fullstack para el laboratorio de **Seguridad en aplicaciones con JWT**.

Incluye:

- Backend con Express.
- MongoDB con Mongoose.
- Autenticación con JWT.
- Encriptación de contraseñas con bcrypt.
- Roles `user` y `admin`.
- Frontend con EJS.
- Diseño con Materialize CSS.
- Dashboard de usuario.
- Dashboard de administrador.
- Perfil editable.
- Páginas 403 y 404.
- Seed automático de roles y usuario administrador.

---

## 1. Requisitos previos

Instala lo siguiente:

- Node.js 18 o superior.
- MongoDB local o Docker Desktop.
- Visual Studio Code recomendado.

---

## 2. Instalar dependencias

Abre una terminal en la carpeta del proyecto y ejecuta:

```bash
npm install
```

---

## 3. Configurar variables de entorno

El proyecto ya incluye un archivo `.env` listo para pruebas locales.

También tienes `.env.example` como referencia.

Contenido principal:

```env
PORT=3000
MONGODB_URI=mongodb://localhost:27017/auth_db
JWT_SECRET=f14e6a1c9843c52190c07232dfb9c0e467d5a910
JWT_EXPIRES_IN=1h
BCRYPT_SALT_ROUNDS=10

ADMIN_EMAIL=admin@demo.com
ADMIN_PASSWORD=Admin@123
```

---

## 4. Iniciar MongoDB

### Opción A: MongoDB instalado en Windows

Inicia el servicio de MongoDB desde Windows o ejecuta MongoDB localmente.

La conexión usada es:

```bash
mongodb://localhost:27017/auth_db
```

### Opción B: usar Docker

Si tienes Docker Desktop, ejecuta:

```bash
docker compose up -d
```

Esto levantará MongoDB en el puerto `27017`.

---

## 5. Ejecutar el proyecto

Modo desarrollo:

```bash
npm run dev
```

Modo normal:

```bash
npm start
```

Luego abre en el navegador:

```text
http://localhost:3000
```

---

## 6. Usuario administrador de prueba

Al iniciar el servidor, se crean automáticamente los roles `user` y `admin`, además de un usuario administrador:

```text
Email: admin@demo.com
Password: Admin@123
```

Con este usuario puedes entrar al dashboard administrador.

---

## 7. Rutas principales de la web

```text
/signIn             Iniciar sesión
/signUp             Registro de usuario
/profile            Mi cuenta / perfil editable
/dashboard/user     Dashboard de usuario
/dashboard/admin    Dashboard administrador
/403                Acceso denegado
/ruta-inexistente   Página 404
```

---

## 8. Endpoints API

### Auth

```http
POST /api/auth/signUp
POST /api/auth/signIn
```

### Users

```http
GET /api/users/me       Usuario autenticado
PUT /api/users/me       Editar perfil propio
GET /api/users          Listar usuarios, solo admin
GET /api/users/:id      Ver detalle de usuario, solo admin
```

---

## 9. Consultar MongoDB con mongosh

```bash
mongosh
```

Luego:

```js
show dbs
use auth_db
db.roles.find().pretty()
db.users.find().pretty()
```

---

## 10. Flujo de prueba recomendado

1. Ejecuta MongoDB.
2. Ejecuta `npm run dev`.
3. Abre `http://localhost:3000/signIn`.
4. Ingresa como admin con `admin@demo.com / Admin@123`.
5. Verifica el dashboard administrador.
6. Crea un usuario en `/signUp`.
7. Inicia sesión con ese usuario.
8. Verifica el dashboard usuario.
9. Edita el perfil en `/profile`.
10. Intenta entrar como usuario normal a `/dashboard/admin` para comprobar la página 403.
11. Abre una ruta falsa como `/abc` para comprobar la página 404.

---

## 11. Contraseña válida para usuarios nuevos

Ejemplo:

```text
Usuario@123
```

Debe tener:

- Mínimo 8 caracteres.
- Al menos 1 mayúscula.
- Al menos 1 número.
- Al menos 1 caracter especial entre `# $ % & * @`.
