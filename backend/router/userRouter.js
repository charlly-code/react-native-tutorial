const express = require('express');
const router = express.Router();
const db = require('../db');
const bcrypt = require('bcrypt');
const multer = require('multer');

// Example route for user registration
const upload = multer();
router.post('/register', upload.none(), (req, res) => {
    // console.log('Received registration data:', req.body);
    const { username, email, password } = req.body;
    const saltRounds = 10;
    const hashedPassword = bcrypt.hashSync(password, saltRounds);
    
    //check if email exist in database
    db.query('SELECT * FROM users WHERE email = ?', [email], (err, results) => {
        if (err) {
            console.error('Error checking email:', err);
            res.status(500).json({ error: 'Internal server error' });
            return;
        }
        if (results.length > 0) {
            res.status(400).json({ error: 'Email already exists' });
            return;
        }
        else {    
            //save to database here
           db.query('INSERT INTO users (username, email, password) VALUES (?, ?, ?)', [username, email, hashedPassword], (err, result) => {
                if (err) {
                    console.error('Error registering user:', err);
                    res.status(500).json({ error: 'Internal server error' });
                    return;
                }
                res.json({ message: 'success' });
            }); 
        }
    });
});
router.post('/login', upload.none(), (req, res) => {
    const { email, password } = req.body;

    db.query('SELECT * FROM users WHERE email = ?', [email], (err, results) => {
        if (err) {
            console.error('Error during login:', err);
            res.status(500).json({ message: 'Internal server error' });
            return;
        }
        if (results.length === 0) {
            res.status(401).json({ message: 'Invalid email or password' });
            return;
        }
        const user = results[0];
        const passwordMatch = bcrypt.compareSync(password, user.password);
        if (!passwordMatch) {
            res.status(401).json({ message: 'Invalid email or password' });
            return;
        }
        
        //generate a token (for simplicity, using user ID as token here, but in production use JWT or similar)
        const token = `token-${user.id}`;
        res.json({ message: 'success', user: user, token: token });
    });
});

// Example route for user login
router.post('/login', (req, res) => {
    const { email, password } = req.body;
    // Here you would typically handle user login logic, such as verifying credentials
    res.json({ message: 'User logged in successfully!' });
});

module.exports = router;