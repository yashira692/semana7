# Instrucciones para completar la entrega

## Capturas sugeridas

Toma capturas de estas páginas:

1. `/signIn` - Inicio de sesión.
2. `/signUp` - Registro.
3. `/dashboard/user` - Dashboard de usuario.
4. `/profile` - Mi cuenta.
5. `/dashboard/admin` - Dashboard administrador.
6. Modal de detalle de usuario en dashboard administrador.
7. `/403` - Acceso denegado.
8. Ruta inexistente, por ejemplo `/no-existe` - Página 404.

## Capturas de MongoDB

Puedes usar MongoDB Compass o mongosh.

Con mongosh:

```js
show dbs
use auth_db
db.roles.find().pretty()
db.users.find().pretty()
```

## Conclusiones sugeridas

Puedes adaptar estas 5 conclusiones:

1. Se implementó una aplicación fullstack con Express, MongoDB y JWT, separando responsabilidades en modelos, repositorios, servicios, controladores, middlewares y rutas.
2. Se reforzó la seguridad del registro mediante bcrypt para el cifrado de contraseñas y validaciones de complejidad antes de almacenar los usuarios.
3. Se aplicó autorización por roles, permitiendo que el rol `admin` acceda al listado completo de usuarios y que el rol `user` solo acceda a su propio dashboard y perfil.
4. Se integró un frontend con EJS y Materialize que consume los endpoints del backend, almacena el token JWT en `sessionStorage` y controla la navegación según el rol del usuario.
5. Se creó un proceso de inicialización con datos semilla para roles y usuario administrador, facilitando la prueba del sistema desde la primera ejecución.

## Link del repositorio

Después de subirlo a GitHub, pega aquí tu enlace:

```text
https://github.com/TU_USUARIO/NOMBRE_DEL_REPOSITORIO
```
