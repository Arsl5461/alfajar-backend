const express = require('express');
const router = express.Router();
const stockReportController = require('../controller/stockReport.controller');

router.post('/', stockReportController.createStockReport);
router.get('/', stockReportController.getAllStockReports);

module.exports = router;