const mongoose = require('mongoose');
require('dotenv').config(); // Carrega as variáveis do arquivo .env

// Puxa a string de conexão do arquivo .env
const uri = process.env.MONGO_URI;

mongoose.connect(uri)
    .then(() => {
        console.log("MongoDB Connected - Conexão com o Atlas estabelecida!");
    })
    .catch((error) => {
        console.log("MongoDB Connection error: ", error);
    });

module.exports = mongoose.connection;