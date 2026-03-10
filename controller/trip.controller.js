const TripModel = require('../models/trip.model');

class TripController {
    // Retorna as viagens de um usuário específico (passado via query ?userName=...)
    static async getUserTrips(req, res) {
        try {
            const { userName } = req.query;
            if (!userName) {
                return res.status(400).json({ error: "O userName é obrigatório." });
            }

            // Busca ordenando da viagem mais recente para a mais antiga
            const trips = await TripModel.find({ userName }).sort({ startDate: -1 });
            res.status(200).json(trips);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }

    // Cria uma nova viagem
    static async createTrip(req, res) {
        try {
            const { userName, startDate, endDate } = req.body;
            
            const newTrip = new TripModel({
                userName,
                startDate: new Date(startDate), // Converte string ISO para Date
                endDate: new Date(endDate)
            });

            await newTrip.save();
            res.status(201).json(newTrip);
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    }

    // Deleta uma viagem pelo ID
    static async deleteTrip(req, res) {
        try {
            const { id } = req.params;
            await TripModel.findByIdAndDelete(id);
            res.status(200).json({ message: "Viagem deletada." });
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    }

    // Retorna as viagens (de um usuário específico ou de todos)
    static async getUserTrips(req, res) {
        try {
            const { userName } = req.query;
            let query = {}; 
            
            // Se mandou o nome na URL, filtra por ele. Se não, busca tudo.
            if (userName) {
                query.userName = userName;
            }

            const trips = await TripModel.find(query).sort({ startDate: -1 });
            res.status(200).json(trips);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }
}

module.exports = TripController;