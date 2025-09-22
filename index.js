const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Simulated database (in-memory for now)
let users = [];
let sessions = {};

// Signup route
app.post('/signup', (req, res) => {
    const { email, password } = req.body;
    if (users.find(u => u.email === email)) {
        return res.status(400).json({ message: "Email already exists" });
    }
    users.push({ email, password, balance: 0 });
    res.json({ message: "Signup successful" });
});

// Login route
app.post('/login', (req, res) => {
    const { email, password } = req.body;
    const user = users.find(u => u.email === email && u.password === password);
    if (!user) {
        return res.status(401).json({ message: "Invalid credentials" });
    }
    sessions[email] = true;
    res.json({ message: "Login successful", email, balance: user.balance });
});

// Deposit route
app.post('/deposit', (req, res) => {
    const { email, amount } = req.body;
    const user = users.find(u => u.email === email);
    if (!user) return res.status(404).json({ message: "User not found" });
    user.balance += amount;
    res.json({ message: "Deposit successful", balance: user.balance });
});

// Withdraw route
app.post('/withdraw', (req, res) => {
    const { email, amount } = req.body;
    const user = users.find(u => u.email === email);
    if (!user) return res.status(404).json({ message: "User not found" });
    if (user.balance < amount) return res.status(400).json({ message: "Insufficient funds" });
    user.balance -= amount;
    res.json({ message: "Withdrawal successful", balance: user.balance });
});

// Dashboard route
app.get('/dashboard/:email', (req, res) => {
    const { email } = req.params;
    const user = users.find(u => u.email === email);
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json({ email: user.email, balance: user.balance });
});

// Root route
app.get('/', (req, res) => {
    res.send("Albaraka Fundings Ltd Backend is running!");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
