const express = require('express');
const path = require('path');
const exphbs = require('express-handlebars');

const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Static folder (CSS, JS, Images)
app.use(express.static(path.join(__dirname, '../public')));  // <-- PERUBAHAN: tambah ../ karena folder api di dalam

// Setup Handlebars
app.engine('hbs', exphbs.engine({
    extname: '.hbs',
    defaultLayout: 'main',
    layoutsDir: path.join(__dirname, '../views/layouts'),  // <-- PERUBAHAN: tambah ../
    partialsDir: path.join(__dirname, '../views/partials'), // <-- PERUBAHAN: tambah ../
}));

app.set('view engine', 'hbs');
app.set('views', path.join(__dirname, '../views')); // <-- PERUBAHAN: tambah ../

// Routes (SAMA PERSIS, gak berubah)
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

// Yang ini PENTING: Ganti app.listen jadi module.exports
module.exports = app;