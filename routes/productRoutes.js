const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');

router.get('/', productController.getAllProducts);
router.get('/new', productController.getAddProduct);
router.post('/', productController.addProduct);
router.get('/:id/edit', productController.getEditProduct);
router.post('/:id', productController.updateProduct);
router.post('/:id/delete', productController.deleteProduct);

module.exports = router;