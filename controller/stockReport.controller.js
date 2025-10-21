const StockReport = require('../model/stockReport.model');

exports.createStockReport = async (req, res) => {
  try {
    const stockReport = new StockReport(req.body);
    await stockReport.save();
    res.status(201).json({ success: true, message: 'Stock report created successfully', stockReport });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error creating stock report', error: error.message });
  }
};

exports.getAllStockReports = async (req, res) => {
  try {
    const stockReports = await StockReport.find();
    res.status(200).json({ success: true, stockReports });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error fetching stock reports', error: error.message });
  }
};