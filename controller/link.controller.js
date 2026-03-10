const LinkModel = require('../models/link.model');

class LinkController {
    // Retorna todos os links cadastrados
    static async getAll(req, res) {
        try {
            const links = await LinkModel.find();
            res.status(200).json(links);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }

    // Cria um novo link/informação
    static async create(req, res) {
        try {
            const newLink = new LinkModel(req.body);
            await newLink.save();
            res.status(201).json(newLink);
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    }

    // Atualiza um link existente
    static async update(req, res) {
        try {
            const updatedLink = await LinkModel.findByIdAndUpdate(req.params.id, req.body, { new: true });
            res.status(200).json(updatedLink);
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    }

    // Deleta um link
    static async delete(req, res) {
        try {
            await LinkModel.findByIdAndDelete(req.params.id);
            res.status(200).json({ message: "Link deletado com sucesso." });
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    }
}

module.exports = LinkController;