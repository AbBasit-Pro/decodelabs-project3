const express = require('express');
const router = express.Router();
const orderController = require('../controllers/orderController');

// Routes for Orders
router.post('/', orderController.createOrder);               // CREATE
router.get('/', orderController.getAllOrders);               // READ ALL
router.get('/:id', orderController.getOrderById);            // READ ONE
router.put('/:id/status', orderController.updateOrderStatus);// UPDATE STATUS
router.delete('/:id', orderController.deleteOrder);          // DELETE

module.exports = router;
