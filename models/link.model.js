const mongoose = require('mongoose');

const linkSchema = new mongoose.Schema({
    titulo: { type: String, required: true },
    dado: { type: String, required: true }, // Pode ser a chave PIX, o endereço ou a URL
    tipo: { type: String, enum: ['info', 'link', 'wifi'], required: true },
}, { timestamps: true });

const LinkModel = mongoose.model('Link', linkSchema);
module.exports = LinkModel;