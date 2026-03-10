const OhModel = require('../models/oh.model');

class OhService {
    // Busca todas as OH's e as agrupa por dia da semana para facilitar o front-end
    static async getSchedule() {
        try {
            const allOhs = await OhModel.find();
            
            const days = ['Segunda-Feira', 'Terça-Feira', 'Quarta-Feira', 'Quinta-Feira', 'Sexta-Feira', 'Sábado', 'Domingo'];
            const schedule = days.map(dayName => {
                return {
                    day: dayName,
                    tasks: allOhs.filter(oh => oh.day === dayName)
                };
            });

            return schedule;
        } catch (error) {
            throw new Error("Erro ao buscar cronograma de OHs: " + error.message);
        }
    }

    // Usado pela coordenação para criar as tarefas na semana
    static async createOh(data) {
        try {
            const newOh = new OhModel(data);
            return await newOh.save();
        } catch (error) {
            throw new Error("Erro ao criar OH: " + error.message);
        }
    }

    // Atualiza status, dono, avaliador e fotos
    static async updateOh(id, updateData) {
        try {
            return await OhModel.findByIdAndUpdate(id, updateData, { new: true });
        } catch (error) {
            throw new Error("Erro ao atualizar OH: " + error.message);
        }
    }

    // Deletar OH
    static async deleteOh(id) {
        try {
            return await OhModel.findByIdAndDelete(id);
        } catch (error) {
            throw new Error("Erro ao excluir OH: " + error.message);
        }
    }
}

module.exports = OhService;