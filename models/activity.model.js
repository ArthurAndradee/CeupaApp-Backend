const mongoose = require('mongoose');

const activitySchema = new mongoose.Schema({
    titulo: {
        type: String,
        required: true
    },
    desc: {
        type: String,
        required: true
    },
    data: {
        type: String,
        default: () => new Date().toLocaleDateString('pt-BR')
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
    evaluator: { // <--- NOVO CAMPO ADICIONADO AQUI
        type: String,
        default: ''
    },
    photos: {
        type: [String], 
        default: []
    }
}, { timestamps: true });

const ActivityModel = mongoose.model('Activity', activitySchema);
module.exports = ActivityModel;