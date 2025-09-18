const mongoose = require('mongoose');
require('dotenv').config();

const Supplier = require('./models/Supplier');
const Product = require('./models/Product');

// Kết nối MongoDB
mongoose.connect(process.env.MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log('Connected to MongoDB for seeding'))
.catch(err => console.error('Could not connect to MongoDB', err));

// Dữ liệu mẫu
const seedData = async () => {
  try {
    // Xóa dữ liệu cũ
    await Supplier.deleteMany({});
    await Product.deleteMany({});

    // Tạo nhà cung cấp
    const supplier1 = new Supplier({
      name: 'Công ty ABC',
      address: '123 Đường XYZ, Quận 1, TP.HCM',
      phone: '02838223344'
    });

    const supplier2 = new Supplier({
      name: 'Công ty DEF',
      address: '456 Đường UVW, Quận 3, TP.HCM',
      phone: '02839998877'
    });

    const supplier3 = new Supplier({
      name: 'Công ty GHI',
      address: '789 Đường RST, Quận 5, TP.HCM',
      phone: '02837776655'
    });

    // Lưu nhà cung cấp
    const savedSupplier1 = await supplier1.save();
    const savedSupplier2 = await supplier2.save();
    const savedSupplier3 = await supplier3.save();

    // Tạo sản phẩm
    const products = [
      {
        name: 'Laptop Dell XPS 13',
        price: 25000000,
        quantity: 15,
        supplierId: savedSupplier1._id
      },
      {
        name: 'iPhone 14 Pro',
        price: 28000000,
        quantity: 20,
        supplierId: savedSupplier1._id
      },
      {
        name: 'Samsung Galaxy S23',
        price: 22000000,
        quantity: 18,
        supplierId: savedSupplier2._id
      },
      {
        name: 'MacBook Pro 16"',
        price: 45000000,
        quantity: 8,
        supplierId: savedSupplier2._id
      },
      {
        name: 'iPad Air 5',
        price: 18000000,
        quantity: 12,
        supplierId: savedSupplier3._id
      },
      {
        name: 'Apple Watch Series 8',
        price: 12000000,
        quantity: 25,
        supplierId: savedSupplier3._id
      }
    ];

    // Lưu sản phẩm
    await Product.insertMany(products);

    console.log('Dữ liệu mẫu đã được tạo thành công!');
    console.log(`Đã tạo ${await Supplier.countDocuments()} nhà cung cấp`);
    console.log(`Đã tạo ${await Product.countDocuments()} sản phẩm`);
    
    process.exit(0);
  } catch (error) {
    console.error('Lỗi khi tạo dữ liệu mẫu:', error);
    process.exit(1);
  }
};

// Chạy seed
seedData();