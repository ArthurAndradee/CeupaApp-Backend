const express = require('express');
const CoreDocsController = require('../controller/coredocs.controller');

const router = express.Router();

router.get('/', CoreDocsController.getDocs);
router.put('/', CoreDocsController.updateDocs);

module.exports = router;