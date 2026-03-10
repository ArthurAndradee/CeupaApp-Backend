const CoreDocsModel = require('../models/coredocs.model');

class CoreDocsController {
    // Busca os links (se não existir no banco, cria com os valores padrão)
    static async getDocs(req, res) {
        try {
            let docs = await CoreDocsModel.findOne();
            if (!docs) {
                docs = new CoreDocsModel();
                await docs.save();
            }
            res.status(200).json(docs);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }

    // Atualiza os links
    static async updateDocs(req, res) {
        try {
            let docs = await CoreDocsModel.findOne();
            if (!docs) docs = new CoreDocsModel();

            docs.estatuto = req.body.estatuto || docs.estatuto;
            docs.regimento = req.body.regimento || docs.regimento;
            docs.portal = req.body.portal || docs.portal;

            await docs.save();
            res.status(200).json(docs);
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    }
}

module.exports = CoreDocsController;