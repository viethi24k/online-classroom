require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');
const Category = require('./models/Category');
(async () => {
  await mongoose.connect(process.env.MONGO_URI);
  if (!(await User.findOne({ email: 'admin@gmail.com' })))
    await User.create({ name: 'Admin', email: 'admin@gmail.com', password: '123456', role: 'admin' });
  for (const n of ['Lập trình', 'Mạng máy tính', 'Cơ sở dữ liệu'])
    if (!(await Category.findOne({ name: n }))) await Category.create({ name: n });
  console.log('Seed xong. Admin: admin@gmail.com / 123456');
  process.exit();
})();
