const ActivityModel = require('../models/activity.model');

class ActivityService {
    // Buscar todas as atividades
    static async getActivities() {
        try {
            return await ActivityModel.find();
        } catch (error) {
            throw new Error("Erro ao buscar atividades: " + error.message);
        }
    }

    // Criar nova atividade
    static async createActivity(data) {
        try {
            const newActivity = new ActivityModel(data);
            return await newActivity.save();
        } catch (error) {
            throw new Error("Erro ao criar atividade: " + error.message);
        }
    }

    // Atualizar uma atividade (usado para assumir, mudar status, enviar fotos ou avaliar)
    static async updateActivity(id, updateData) {
        try {
            return await ActivityModel.findByIdAndUpdate(
                id, 
                updateData, 
                { new: true } // Retorna o documento já atualizado
            );
        } catch (error) {
            throw new Error("Erro ao atualizar atividade: " + error.message);
        }
    }

    // Deletar atividade (usado pela coordenação)
    static async deleteActivity(id) {
        try {
            return await ActivityModel.findByIdAndDelete(id);
        } catch (error) {
            throw new Error("Erro ao deletar atividade: " + error.message);
        }
    }
}

module.exports = ActivityService;