const express = require('express');
const router = express.Router();
const supplierController = require('../controllers/supplierController');

router.get('/', supplierController.getAllSuppliers);
router.get('/new', supplierController.getAddSupplier);
router.post('/', supplierController.addSupplier);
router.get('/:id/edit', supplierController.getEditSupplier);
router.post('/:id', supplierController.updateSupplier);
router.post('/:id/delete', supplierController.deleteSupplier);

module.exports = router;