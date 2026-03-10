const express = require('express');
const multer = require('multer');
const ActivityController = require('../controller/activity.controller');

const router = express.Router();

// Configuração básica do Multer para salvar as imagens com nomes únicos
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, 'uploads/')
    },
    filename: function (req, file, cb) {
        cb(null, Date.now() + '-' + file.originalname)
    }
});
const upload = multer({ storage: storage });

router.get('/', ActivityController.getAll);
router.post('/', ActivityController.create);
router.put('/:id', ActivityController.update);
router.delete('/:id', ActivityController.delete);

// NOVA ROTA: Upload de múltiplas fotos
router.put('/:id/upload', upload.array('photos', 5), ActivityController.uploadPhotos);

module.exports = router;