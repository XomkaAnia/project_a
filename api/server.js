const express = require('express');
const mongoose = require('mongoose');
const path = require('path');
const app = express();
app.set('trust proxy', 1);
const dotenv = require('dotenv');
const session = require('express-session');
const MongoStore = require('connect-mongo');
dotenv.config();
const authRoutes = require("./routes/auth");

app.use(express.json()); // щоб парсити JSON в запитах
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, '../public')));

// Session configuration
const sessionConfig = {
    secret: process.env.SESSION_SECRET || 'fallback-secret-key',
    resave: false,
    saveUninitialized: false,
    store: MongoStore.create({
        mongoUrl: process.env.mongourl,
        touchAfter: 24 * 3600,
        crypto: {
            secret: process.env.SESSION_SECRET || 'fallback-secret-key',
        },
    }),
    cookie: {
        maxAge: 1000 * 60 * 60 * 24 * 7, // 7 днів
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax',
    },
    name: 'sessionId', // Кастомна назва cookie
};
app.use(session(sessionConfig));

async function connectDB() {
    try {
        await mongoose.connect(
            process.env.mongourl);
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
    if (!req.session.userId) {
        res.status(401).json({ error: 'log in needed' });
    } else {
        res.sendFile(path.join(__dirname, "../public", "secret.html"));
    }
})

app.use((req, res) => {
    res.status(404).sendFile(path.join(__dirname, "../public", "404.html"));
});

app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ error: 'error' });
});

if (process.env.NODE_ENV !== 'production') {
    const PORT = process.env.PORT || 3000;
    app.listen(PORT, () =>
        console.log(`http://localhost:${PORT}`)
    );
}



module.exports = app;
