const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');

// Dummy user (for testing only)
const DUMMY_USER = {
  id: '12345',
  username: 'testuser',
  password: 'password123'
};

// Login Route
router.post('/login', (req, res) => {
  const { username, password } = req.body;

  if (username === DUMMY_USER.username && password === DUMMY_USER.password) {
    const token = jwt.sign({ id: DUMMY_USER.id }, process.env.JWT_SECRET, {
      expiresIn: '1h',
    });
    return res.json({ token });
  }

  res.status(401).json({ error: 'Invalid credentials' });
});

// Register Route (optional)
router.post('/register', (req, res) => {
  // Just return success for now
  res.status(201).json({ message: 'User registered successfully (not actually saved)' });
});

// Verify token route
router.get('/verify', (req, res) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ error: 'No token provided' });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    res.json({ user: decoded });
  } catch (err) {
    res.status(403).json({ error: 'Invalid token' });
  }
});

module.exports = router;
