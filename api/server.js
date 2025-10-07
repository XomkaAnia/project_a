const express = require('express');
const mongoose = require('mongoose');
const path = require('path');
const app = express();

app.use(express.json()); // щоб парсити JSON в запитах
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, '../public')));

async function connectDB() {
    try {
        await mongoose.connect(
            'mongodb+srv://erv:GMdc4ZtijM5Qu3SU@cluster0.9t7xtny.mongodb.net'
        );
        console.log(' MongoDB підключено');
    } catch (err) {
        console.error('Помилка підключення:', err);
    }
}
connectDB();

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, "../public", "index.html"));})

const PORT = 3033;
app.listen(PORT, () =>
    console.log(` Сервер запущено на http://localhost:${PORT}`)
);