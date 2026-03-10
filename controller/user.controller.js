const UserService = require('../services/user.service');
const UserModel = require('../models/user.model');
const bcrypt = require('bcrypt'); // <--- IMPORTAMOS O BCRYPT AQUI

class UserController {
    // Controller de Cadastro
    static async register(req, res) {
        try {
            const { nome, email, senha, casa } = req.body;
            const newUser = await UserService.registerUser({ nome, email, senha, casa });
            
            res.status(201).json({ 
                message: "Conta criada com sucesso!", 
                user: { id: newUser._id, nome: newUser.nome, email: newUser.email, casa: newUser.casa }
            });
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    }

    // Controller de Login
    static async login(req, res) {
        try {
            const { email, senha } = req.body;
            
            const user = await UserModel.findOne({ email });

            if (!user) {
                return res.status(404).json({ error: "Usuário não encontrado." });
            }

            // ---> A CORREÇÃO ESTÁ AQUI <---
            // Usa o bcrypt para checar se a senha digitada gera o mesmo hash do banco
            const isMatch = await bcrypt.compare(senha, user.senha);
            
            if (!isMatch) {
                return res.status(401).json({ error: "Senha incorreta." });
            }

            // Trava de aprovação da coordenação
            if (!user.isApproved) {
                return res.status(403).json({ error: "Sua conta ainda está pendente de aprovação pela coordenação." });
            }

            res.status(200).json({ message: "Login efetuado", user });
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }

    // Controller de Redefinição de Senha
    static async resetPassword(req, res) {
        try {
            const { email, senha } = req.body; 
            await UserService.resetPassword(email, senha);
            
            res.status(200).json({ message: "Senha redefinida com sucesso!" });
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    }

    // Controller para buscar todos os moradores
    static async getAllUsers(req, res) {
        try {
            const users = await UserModel.find({}, 'nome role casa');
            res.status(200).json(users);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }

    // Busca usuários pendentes de aprovação
    static async getPendingUsers(req, res) {
        try {
            const pendingUsers = await UserModel.find({ isApproved: false });
            res.status(200).json(pendingUsers);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }

    // Aprova usuário
    static async approveUser(req, res) {
        try {
            await UserModel.findByIdAndUpdate(req.params.id, { isApproved: true });
            res.status(200).json({ message: "Usuário aprovado com sucesso!" });
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    }

    // Rejeita/Deleta usuário
    static async rejectUser(req, res) {
        try {
            await UserModel.findByIdAndDelete(req.params.id);
            res.status(200).json({ message: "Usuário rejeitado e deletado." });
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    }
}

module.exports = UserController;