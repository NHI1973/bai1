const Supplier = require('../models/Supplier');

// Hiển thị danh sách nhà cung cấp
exports.getAllSuppliers = async (req, res) => {
  try {
    const suppliers = await Supplier.find();
    res.render('suppliers/index', { suppliers });
  } catch (error) {
    res.status(500).send(error.message);
  }
};

// Hiển thị form thêm nhà cung cấp
exports.getAddSupplier = (req, res) => {
  res.render('suppliers/new');
};

// Thêm nhà cung cấp mới
exports.addSupplier = async (req, res) => {
  try {
    const { name, address, phone } = req.body;
    const newSupplier = new Supplier({ name, address, phone });
    await newSupplier.save();
    res.redirect('/suppliers');
  } catch (error) {
    res.status(500).send(error.message);
  }
};

// Hiển thị form chỉnh sửa nhà cung cấp
exports.getEditSupplier = async (req, res) => {
  try {
    const supplier = await Supplier.findById(req.params.id);
    res.render('suppliers/edit', { supplier });
  } catch (error) {
    res.status(500).send(error.message);
  }
};

// Cập nhật nhà cung cấp
exports.updateSupplier = async (req, res) => {
  try {
    const { name, address, phone } = req.body;
    await Supplier.findByIdAndUpdate(req.params.id, { name, address, phone });
    res.redirect('/suppliers');
  } catch (error) {
    res.status(500).send(error.message);
  }
};

// Xóa nhà cung cấp
exports.deleteSupplier = async (req, res) => {
  try {
    await Supplier.findByIdAndDelete(req.params.id);
    res.redirect('/suppliers');
  } catch (error) {
    res.status(500).send(error.message);
  }
};