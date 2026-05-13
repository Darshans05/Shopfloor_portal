const express = require('express');
const router = express.Router();
const { getPlannedOrders } = require('../controllers/plannedOrderController');

router.get('/', getPlannedOrders);

module.exports = router;
