const express = require('express');
const path = require('path');
const exphbs = require('express-handlebars');

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Static folder (CSS, JS, Images)
app.use(express.static(path.join(__dirname, 'public')));

// Setup Handlebars (FIX: pakai express-handlebars biar layout jalan)
app.engine('hbs', exphbs.engine({
    extname: '.hbs',
    defaultLayout: 'main',
    layoutsDir: path.join(__dirname, 'views/layouts'),
    partialsDir: path.join(__dirname, 'views/partials'),
}));

app.set('view engine', 'hbs');
app.set('views', path.join(__dirname, 'views'));

// Routes
app.get('/', (req, res) => {
    res.render('pages/home', { title: 'Home | Portfolio' });
});

app.get('/about', (req, res) => {
    res.render('pages/about', { title: 'About | Portfolio' });
});

app.get('/projects', (req, res) => {
    res.render('pages/projects', { title: 'Projects | Portfolio' });
});

app.get('/skills', (req, res) => {
    res.render('pages/skills', { title: 'Skills | Portfolio' });
});

app.get('/contact', (req, res) => {
    res.render('pages/contact', { title: 'Contact | Portfolio' });
});

// Run server
app.listen(PORT, () => {
    console.log(`✅ Server running at http://localhost:${PORT}`);
});