const express = require('express');
const fs = require('fs');
const bodyParser = require('body-parser');

const app = express();
app.use(bodyParser.json());

const USERS_FILE = 'users.json';

// Signup Route
app.post('/signup', (req, res) => {
  const { name, password } = req.body;

  if (!name || !password) {
    return res.status(400).json({ message: 'Name and password required' });
  }

  // Read current users
  const users = JSON.parse(fs.readFileSync(USERS_FILE, 'utf-8'));

  // Check if user already exists
  const existingUser = users.find(u => u.name === name);
  if (existingUser) {
    return res.status(400).json({ message: 'User already exists' });
  }

  // Add new user
  users.push({ name, password });

  // Save updated list
  fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2));

  res.status(201).json({ message: 'Signup successful!' });
});

// Login Route
app.post('/login', (req, res) => {
  const { name, password } = req.body;

  if (!name || !password) {
    return res.status(400).json({ message: 'Name and password required' });
  }

  const users = JSON.parse(fs.readFileSync(USERS_FILE, 'utf-8'));

  const user = users.find(u => u.name === name && u.password === password);

  if (user) {
    res.json({ message: `Welcome, ${name}!` });const express = require('express');
const fs = require('fs');
const bodyParser = require('body-parser');

const app = express();
app.use(bodyParser.json());

const USERS_FILE = 'users.json';

// Signup Route
app.post('/signup', (req, res) => {
  const { name, password } = req.body;

  if (!name || !password) {
    return res.status(400).json({ message: 'Name and password required' });
  }

  // Read current users
  const users = JSON.parse(fs.readFileSync(USERS_FILE, 'utf-8'));

  // Check if user already exists
  const existingUser = users.find(u => u.name === name);
  if (existingUser) {
    return res.status(400).json({ message: 'User already exists' });
  }

  // Add new user
  users.push({ name, password });

  // Save updated list
  fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2));

  res.status(201).json({ message: 'Signup successful!' });
});

// Login Route
app.post('/login', (req, res) => {
  const { name, password } = req.body;

  if (!name || !password) {
    return res.status(400).json({ message: 'Name and password required' });
  }

  const users = JSON.parse(fs.readFileSync(USERS_FILE, 'utf-8'));

  const user = users.find(u => u.name === name && u.password === password);

  if (user) {
    res.json({ message: `Welcome, ${name}!` });
  } else {
    res.status(401).json({ message: 'Invalid credentials' });
  }
});

// Default route
app.get('/', (req, res) => {
  res.send('👋 Welcome to Code Academy Gatekeeper App!');
});

// Start server
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

  } else {
    res.status(401).json({ message: 'Invalid credentials' });
  }
});

// Default route
app.get('/', (req, res) => {
  res.send('👋 Welcome to Code Academy Gatekeeper App!');
});

// Start server
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
