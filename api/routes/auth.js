const express = require("express");

const routes = express.Router();
const path = require("path");
const Users = require('../models/users');
const bcrypt = require("bcrypt");


routes.get('/register', (req, res) => {
    res.sendFile(path.join(__dirname, "..", "..", "public", "register.html"));
});


// Обробка реєстрації
routes.post('/register', async (req, res) => {
    const { username, password } = req.body;
    if (!username || !password || password.length < 6){
         return res.status(400).json({ message: " username and password are required (at least 6 symbols)" 
        }); }
    let user = await Users.findOne({username})
    if (user){
        return res.status(409).json({message: "user already exists"})
    };
    const hashPassword = await bcrypt.hash(password, 10);
    const newUser = new Users({ username, password: hashPassword });
    await newUser.save();
    return res.status(201).json({message: "user created"});
});

module.exports = routes;