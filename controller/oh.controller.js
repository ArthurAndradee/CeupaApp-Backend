const OhService = require('../services/oh.service');

class OhController {
    static async getSchedule(req, res) {
        try {
            const schedule = await OhService.getSchedule();
            res.status(200).json(schedule);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }

    static async create(req, res) {
        try {
            const newOh = await OhService.createOh(req.body);
            res.status(201).json(newOh);
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    }

    static async update(req, res) {
        try {
            const updatedOh = await OhService.updateOh(req.params.id, req.body);
            res.status(200).json(updatedOh);
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    }

    static async delete(req, res) {
        try {
            await OhService.deleteOh(req.params.id);
            res.status(200).json({ message: "OH deletada" });
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    }

    // Faz o upload das fotos fisicamente usando o Multer e salva os caminhos
    static async uploadPhotos(req, res) {
        try {
            const { id } = req.params;
            const { status } = req.body;
            
            const photoPaths = req.files.map(file => `/${file.path.replace(/\\/g, '/')}`);

            const updatedOh = await OhService.updateOh(id, {
                status: status,
                photos: photoPaths
            });

            res.status(200).json(updatedOh);
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    }
}

module.exports = OhController;