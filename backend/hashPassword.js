const bcrypt = require('bcryptjs');

const plainPassword = 'admin123'; // Replace with your password

bcrypt.hash(plainPassword, 10, (err, hash) => {
  if (err) {
    console.error('Error hashing password:', err);
    return;
  }
  console.log('Hashed password:', hash);
});
