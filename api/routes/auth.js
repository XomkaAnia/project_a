const express = require("express");

const routes = express.Router();
const path = require("path");
const Users = require('../models/users');
const bcrypt = require("bcrypt");


routes.get('/register', (req, res) => {
    if (req.session.userId) {
        return res.redirect('/secret');
    }
    res.sendFile(path.join(__dirname, "..", "..", "public", "register.html"));
});

routes.get('/login', (req, res) => {
    if (req.session.userId) {
        return res.redirect('/secret');
    }
    res.sendFile(path.join(__dirname, "..", "..", "public", "login.html"));
});

// Обробка реєстрації
routes.post('/register', async (req, res) => {
    const { username, password } = req.body;
    if (!username || !password || password.length < 6) {
        return res.status(400).json({
            message: " username and password are required (at least 6 symbols)"
        });
    }
    let user = await Users.findOne({ username })
    if (user) {
        return res.status(409).json({ message: "user already exists" })
    };
    const hashPassword = await bcrypt.hash(password, 10);
    const newUser = new Users({ username, password: hashPassword });
    await newUser.save();
    return res.status(201).json({ message: "user created" });
});

routes.post('/login', async (req, res) => {
    const { username, password } = req.body;
    const user = await Users.findOne({ username });
    if (!user) {
        return res.status(404).json({ message: 'user not found' });
    }
    // Порівнюємо введений пароль з хешем
    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(409).json({ message: "Incorrect password" });
    req.session.userId = user._id.toString();
    req.session.username = user.username;
    req.session.save((err) => {
        if (err) {
            console.error('Session save error:', err);
            return res
                .status(500)
                .json({ error: 'Session save error' });
        }
        res.status(200).json({
            message: 'Succesful login',
            user: {
                id: user._id,
                username: user.username,
            },
        });
    });
});

routes.post('/logout', (req, res) => {
    req.session.destroy((err) => {
        if (err) {
            console.error('Logout error:', err);
            return res.status(500).json({ error: 'Log out error' });
        }
        res.clearCookie('sessionId');
        res.json({ message: 'Succesful log out' });
    });
});

// Отримання даних користувача
routes.get('/me', async (req, res) => {
    try {
        if (!req.session.userId) {
            return res.status(401).json({ error: 'Необхідна авторизація' });
        }
        // Отримуємо повні дані користувача з бази
        const user = await Users.findById(req.session.userId).select(
            '-password'
        );
        if (!user) {
            return res.status(404).json({ error: 'user not found' });
        }
        res.json({
            user: {
                _id: user._id,
                username: user.username,
                createdAt: user.createdAt,
            },
        });
    } catch (error) {
        console.error('Get user error:', error);
        res.status(500).json({ error: 'data error' });
    }
});

module.exports = routes;