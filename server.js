const express = require('express');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = 3000;

// Teeninda staatilisi faile (style.css, app.js, images)
app.use(express.static(path.join(__dirname)));

// Seadista EJS template engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname));

// Pealeht
app.get('/', (req, res) => {
    const profile = JSON.parse(fs.readFileSync(path.join(__dirname, 'profile.json'), 'utf8'));
    res.render('index', { profile });
});

app.listen(PORT, () => {
    console.log(`Server töötab: http://localhost:${PORT}`);
});