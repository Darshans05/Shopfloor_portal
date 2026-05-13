const express = require('express');
const router = express.Router();
const { getProductionOrders } = require('../controllers/productionOrderController');

router.get('/', getProductionOrders);

module.exports = router;
