const mongoose = require('mongoose');

const ohSchema = new mongoose.Schema({
    day: {
        type: String,
        required: true,
        enum: ['Segunda-Feira', 'Terça-Feira', 'Quarta-Feira', 'Quinta-Feira', 'Sexta-Feira', 'Sábado', 'Domingo']
    },
    area: {
        type: String,
        required: true
    },
    isPriority: {
        type: Boolean,
        default: false
    },
    status: {
        type: String,
        enum: ['livre', 'ocupado', 'pendente', 'concluida'],
        default: 'livre'
    },
    owner: {
        type: String,
        default: ''
    },
    evaluator: {
        type: String,
        default: ''
    },
    photos: {
        type: [String], // Armazena os caminhos/URLs das imagens enviadas
        default: []
    },
    checklist: {
        type: [String], // NOVO: Armazena as tarefas específicas
        default: []
    },
}, { timestamps: true });

const OhModel = mongoose.model('Oh', ohSchema);
module.exports = OhModel;