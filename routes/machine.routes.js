const express = require('express');
const MachineController = require('../controller/machine.controller');

const router = express.Router();

router.get('/', MachineController.getSchedule);
router.put('/', MachineController.updateSchedule); // Para salvar as reservas e avisos

module.exports = router;