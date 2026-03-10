const express = require('express');
const UserController = require('../controller/user.controller');

const router = express.Router();

// Rotas de Autenticação
router.post('/signup', UserController.register); // (ou .signup dependendo de como está o nome da sua função no controller)
router.post('/login', UserController.login);
router.post('/reset-password', UserController.resetPassword);

// Rotas de Gestão de Usuários (Coordenação)
router.get('/', UserController.getAllUsers);
router.get('/pending', UserController.getPendingUsers);           // Buscar pendentes
router.put('/approve/:id', UserController.approveUser);           // Aprovar
router.delete('/reject/:id', UserController.rejectUser);          // Rejeitar

module.exports = router;