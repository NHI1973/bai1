const Product = require('../models/Product');
const Supplier = require('../models/Supplier');

// Hiển thị danh sách sản phẩm
exports.getAllProducts = async (req, res) => {
  try {
    const products = await Product.find().populate('supplierId');
    res.render('products/index', { products });
  } catch (error) {
    res.status(500).send(error.message);
  }
};

// Hiển thị form thêm sản phẩm
exports.getAddProduct = async (req, res) => {
  try {
    const suppliers = await Supplier.find();
    res.render('products/new', { suppliers });
  } catch (error) {
    res.status(500).send(error.message);
  }
};

// Thêm sản phẩm mới
exports.addProduct = async (req, res) => {
  try {
    const { name, price, quantity, supplierId } = req.body;
    const newProduct = new Product({ name, price, quantity, supplierId });
    await newProduct.save();
    res.redirect('/products');
  } catch (error) {
    res.status(500).send(error.message);
  }
};

// Hiển thị form chỉnh sửa sản phẩm
exports.getEditProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    const suppliers = await Supplier.find();
    res.render('products/edit', { product, suppliers });
  } catch (error) {
    res.status(500).send(error.message);
  }
};

// Cập nhật sản phẩm
exports.updateProduct = async (req, res) => {
  try {
    const { name, price, quantity, supplierId } = req.body;
    await Product.findByIdAndUpdate(req.params.id, { name, price, quantity, supplierId });
    res.redirect('/products');
  } catch (error) {
    res.status(500).send(error.message);
  }
};

// Xóa sản phẩm
exports.deleteProduct = async (req, res) => {
  try {
    await Product.findByIdAndDelete(req.params.id);
    res.redirect('/products');
  } catch (error) {
    res.status(500).send(error.message);
  }
};