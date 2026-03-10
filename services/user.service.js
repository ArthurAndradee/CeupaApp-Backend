const UserModel = require('../models/user.model');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

// Chave secreta para gerar os Tokens (Em produção, coloque isso no seu arquivo .env)
const JWT_SECRET = process.env.JWT_SECRET || 'chave_super_secreta_ceupa';

class UserService {
    // --- CRIAR CONTA (SignUp) ---
    static async registerUser({ nome, email, senha, casa }) {
        try {
            // Verifica se o email já está cadastrado
            const existingUser = await UserModel.findOne({ email });
            if (existingUser) {
                throw new Error("Este email já está em uso.");
            }

            // Criptografa a senha antes de salvar
            const salt = await bcrypt.genSalt(10);
            const hashedPassword = await bcrypt.hash(senha, salt);

            // Cria e salva o usuário
            const newUser = new UserModel({
                nome,
                email,
                senha: hashedPassword,
                casa
            });

            return await newUser.save();
        } catch (error) {
            throw error;
        }
    }

    // --- LOGIN ---
    static async loginUser(email, senha) {
        try {
            // Verifica se o usuário existe
            const user = await UserModel.findOne({ email });
            if (!user) {
                throw new Error("Usuário não encontrado.");
            }

            // Compara a senha digitada com a senha criptografada no banco
            const isMatch = await bcrypt.compare(senha, user.senha);
            if (!isMatch) {
                throw new Error("Senha incorreta.");
            }

            // Gera o Token de Sessão (JWT)
            const token = jwt.sign(
                { id: user._id, email: user.email, role: user.role, casa: user.casa },
                JWT_SECRET,
                { expiresIn: '7d' } // Token expira em 7 dias
            );

            return { user, token };
        } catch (error) {
            throw error;
        }
    }

    // --- REDEFINIR SENHA (Password Recovery) ---
    static async resetPassword(email, novaSenha) {
        try {
            const user = await UserModel.findOne({ email });
            if (!user) {
                throw new Error("Usuário não encontrado.");
            }

            // Criptografa a nova senha
            const salt = await bcrypt.genSalt(10);
            const hashedNewPassword = await bcrypt.hash(novaSenha, salt);

            // Atualiza a senha no banco
            user.senha = hashedNewPassword;
            await user.save();

            return user;
        } catch (error) {
            throw error;
        }
    }
}

module.exports = UserService;