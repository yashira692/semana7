import express from 'express';

const router = express.Router();

router.get('/', (req, res) => res.redirect('/signIn'));
router.get('/signIn', (req, res) => res.render('pages/signin', { title: 'Iniciar sesión' }));
router.get('/signUp', (req, res) => res.render('pages/signup', { title: 'Registrarse' }));
router.get('/profile', (req, res) => res.render('pages/profile', { title: 'Mi cuenta' }));
router.get('/dashboard/user', (req, res) => res.render('pages/dashboard-user', { title: 'Dashboard de usuario' }));
router.get('/dashboard/admin', (req, res) => res.render('pages/dashboard-admin', { title: 'Dashboard administrador' }));
router.get('/403', (req, res) => res.status(403).render('pages/403', { title: 'Acceso denegado' }));

export default router;
