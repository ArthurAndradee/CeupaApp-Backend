const express = require('express');
const multer = require('multer');
const OhController = require('../controller/oh.controller');

const router = express.Router();

// Configuração do Multer (reaproveitando a mesma lógica de atividades)
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, 'uploads/')
    },
    filename: function (req, file, cb) {
        cb(null, Date.now() + '-oh-' + file.originalname)
    }
});
const upload = multer({ storage: storage });

router.get('/', OhController.getSchedule);
router.post('/', OhController.create);
router.put('/:id', OhController.update);
router.delete('/:id', OhController.delete);

// Rota específica para upload de fotos das OH's
router.put('/:id/upload', upload.array('photos', 5), OhController.uploadPhotos);

module.exports = router;