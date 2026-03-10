const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    nome: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true, // Garante que não existam dois usuários com o mesmo email
        lowercase: true
    },
    senha: {
        type: String,
        required: true
    },
    casa: {
        type: String,
        required: true
    },
    role: {
        type: String,
        enum: ['morador', 'coordenador'],
        default: 'morador' // Padrão é morador
    },

    isApproved: { 
        type: Boolean, default: false 
    } 

}, { timestamps: true });

const UserModel = mongoose.model('User', userSchema);
module.exports = UserModel;