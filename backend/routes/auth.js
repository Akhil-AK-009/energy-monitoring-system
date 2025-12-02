// backend/routes/auth.js
const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const router = express.Router();
const { connection } = require('../config/dbSql');

const JWT_SECRET = 'your_super_secret_env_key'; // Put this in an environment variable

// Use a strong password hash in your database
// For setup: hash a password with bcrypt and store the hash in your users table.

router.post('/login', (req, res) => {
  const { username, password } = req.body;
  const query = 'SELECT * FROM users WHERE username = ? LIMIT 1';
  connection.query(query, [username], async (err, results) => {
    if (err) return res.status(500).json({ success: false, message: 'Database error.' });

    if (results.length === 0) {
      return res.status(401).json({ success: false, message: 'Invalid credentials' });
    }

    const user = results[0];
    // Compare password hash
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).json({ success: false, message: 'Invalid credentials' });
    }

    // Create JWT token
    const token = jwt.sign({ username: user.username, isAdmin: true }, JWT_SECRET, { expiresIn: '2h' });
    res.json({ success: true, username: user.username, token });
  });
});

// Middleware to protect dashboard routes
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];
  if (!token) return res.sendStatus(401);

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) return res.sendStatus(403);
    req.user = user;
    next();
  });
};

module.exports = { router, authenticateToken };
