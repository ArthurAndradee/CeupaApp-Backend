const ActivityService = require('../services/activity.service');

class ActivityController {
    // GET /activities
    static async getAll(req, res) {
        try {
            const activities = await ActivityService.getActivities();
            res.status(200).json(activities);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }

    // POST /activities
    static async create(req, res) {
        try {
            const newActivity = await ActivityService.createActivity(req.body);
            res.status(201).json(newActivity);
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    }

    // PUT /activities/:id
    static async update(req, res) {
        try {
            const { id } = req.params;
            const updatedActivity = await ActivityService.updateActivity(id, req.body);
            if (!updatedActivity) {
                return res.status(404).json({ error: "Atividade não encontrada" });
            }
            res.status(200).json(updatedActivity);
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    }

    // DELETE /activities/:id
    static async delete(req, res) {
        try {
            const { id } = req.params;
            const deletedActivity = await ActivityService.deleteActivity(id);
            if (!deletedActivity) {
                return res.status(404).json({ error: "Atividade não encontrada" });
            }
            res.status(200).json({ message: "Atividade deletada com sucesso" });
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    }

    // PUT /activities/:id/upload
    static async uploadPhotos(req, res) {
        try {
            const { id } = req.params;
            const { status } = req.body;

            // req.files contém as fotos upadas. Mapeamos para pegar apenas o caminho (cria as URLs).
            const photoPaths = req.files.map(file => `/${file.path.replace(/\\/g, '/')}`);

            const updatedActivity = await ActivityService.updateActivity(id, {
                status: status,
                photos: photoPaths
            });
        
            res.status(200).json(updatedActivity);
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    }
}

module.exports = ActivityController;