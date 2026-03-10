const mongoose = require('mongoose');

const coreDocsSchema = new mongoose.Schema({
    estatuto: { 
        type: String, 
        default: "https://ceupa.com.br/documentos/Estatuto-fevereiro-2014.pdf" 
    },
    regimento: { 
        type: String, 
        default: "https://ceupa.com.br/documentos/Regimento_interno_janeiro_2017.pdf" 
    },
    portal: { 
        type: String, 
        default: "https://drive.google.com/drive/u/8/folders/1E-xHNshEgRP7eY8TGB6Dp9-r3iCpCtl0" 
    }
}, { timestamps: true });

const CoreDocsModel = mongoose.model('CoreDocs', coreDocsSchema);
module.exports = CoreDocsModel;