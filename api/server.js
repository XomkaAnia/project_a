const express = require('express');
const mongoose = require('mongoose');
const path = require('path');
const app = express();
const dotenv = require('dotenv');
dotenv.config();
const authRoutes = require("./routes/auth");

app.use(express.json()); // щоб парсити JSON в запитах
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, '../public')));

async function connectDB() {
    try {
        await mongoose.connect(
            process.env.mongourl        );
        console.log(' MongoDB підключено');
    } catch (err) {
        console.error('Помилка підключення:', err);
    }
}
connectDB();

app.use("/", authRoutes);

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, "../public", "index.html"));
})

app.get('/secret', (req, res) => {
    res.sendFile(path.join(__dirname, "../public", "secret.html"));
})

app.use((req, res) => {
    res.status(404).sendFile(path.join(__dirname, "../public", "404.html"));
});

const PORT = 3033;
app.listen(PORT, () =>
    console.log(` Сервер запущено на http://localhost:${PORT}`)
);