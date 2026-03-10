const mongoose = require('mongoose');

const slotSchema = new mongoose.Schema({
    id: { type: String, required: true }, // ID único gerado no front
    time: { type: String, required: true }, // ex: "07:00 - 11:00"
    user: { type: String, default: "" } // Nome de quem reservou
}, { _id: false });

const daySchema = new mongoose.Schema({
    day: { type: String, required: true },
    slots: { type: [slotSchema], default: [] }
}, { _id: false });

const machineConfigSchema = new mongoose.Schema({
    machineStatusMessage: { type: String, default: "" }, // Mensagem da coordenação
    weeklySchedule: { type: [daySchema], default: [] } // Dias da semana e seus horários
}, { timestamps: true });

const MachineModel = mongoose.model('Machine', machineConfigSchema);
module.exports = MachineModel;