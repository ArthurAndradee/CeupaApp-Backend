const MachineModel = require('../models/machine.model');

class MachineController {
    // Busca a configuração atual. Se não existir, cria o molde da semana padrão.
    static async getSchedule(req, res) {
        try {
            let config = await MachineModel.findOne();
            
            if (!config) {
                const defaultDays = ['Segunda-Feira', 'Terça-Feira', 'Quarta-Feira', 'Quinta-Feira', 'Sexta-Feira', 'Sábado', 'Domingo'];
                const initialSchedule = defaultDays.map(day => ({ day: day, slots: [] }));
                
                config = new MachineModel({
                    machineStatusMessage: "",
                    weeklySchedule: initialSchedule
                });
                await config.save();
            }
            
            res.status(200).json(config);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }

    // Coordenação e Moradores usam a mesma rota PUT para atualizar tudo (Avisos, criar horários, fazer/cancelar reserva)
    static async updateSchedule(req, res) {
        try {
            const { machineStatusMessage, weeklySchedule } = req.body;
            
            // Procura o documento existente (só temos 1)
            let config = await MachineModel.findOne();
            if (!config) return res.status(404).json({ error: "Configuração não encontrada" });

            config.machineStatusMessage = machineStatusMessage;
            config.weeklySchedule = weeklySchedule;
            
            await config.save();

            res.status(200).json(config);
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    }
}

module.exports = MachineController;