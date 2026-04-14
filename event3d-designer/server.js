const express = require('express');
const cookieParser = require('cookie-parser');
const path = require('path');
const authRoutes = require('./routes/auth');
const { requireAuth } = require('./middleware/auth');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));
// Serve three.js from node_modules
app.use('/three', express.static(path.join(__dirname, 'node_modules/three/build')));
app.use('/three/addons', express.static(path.join(__dirname, 'node_modules/three/examples/jsm')));

// API Routes
app.use('/api', authRoutes);

// View Routes
// Redirect to dashboard if logged in, otherwise serve login/signup
app.get('/', (req, res) => {
    const token = req.cookies.token;
    if (token) {
        return res.redirect('/home');
    }
    res.sendFile(path.join(__dirname, 'views', 'index.html'));
});

app.get('/home', requireAuth, (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'home.html'));
});

app.get('/profile', requireAuth, (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'profile.html'));
});

app.get('/designer', requireAuth, (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'designer.html'));
});


app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});