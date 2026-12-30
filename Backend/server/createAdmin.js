import connectDB from './config/db.js';
import User from './models/User.js';

const createAdmin = async () => {
  try {
    await connectDB();
    
    const adminEmail = 'jelinjelin888@gmail.com';
    const previousAdminEmail = 'jadeforstudents@gmail.com';
    const adminPassword = 'Jelin_888';

    let user = await User.findOne({ email: adminEmail });
    if (user && user.role !== 'admin') {
      throw new Error('The requested admin email is already used by a non-admin account.');
    }

    if (!user) {
      user = await User.findOne({ email: previousAdminEmail, role: 'admin' });
      if (user) user.email = adminEmail;
    }

    if (user) {
      user.role = 'admin';
      user.isVerified = true;
      await user.save();
      console.log(`✅ Admin account updated successfully: ${adminEmail}`);
    } else {
      user = new User({
        name: 'Admin User',
        email: adminEmail,
        password: adminPassword,
        phone: '9876543210',
        role: 'admin',
        isVerified: true,
      });
      await user.save();
      console.log(`✅ Admin account created successfully: ${adminEmail}`);
    }
    
    process.exit(0);
  } catch (error) {
    console.error(`❌ Error creating admin account: ${error.message}`);
    process.exit(1);
  }
};

createAdmin();
