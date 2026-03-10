const express = require('express');
const LinkController = require('../controller/link.controller');

const router = express.Router();

router.get('/', LinkController.getAll);
router.post('/', LinkController.create);
router.put('/:id', LinkController.update);
router.delete('/:id', LinkController.delete);

module.exports = router;