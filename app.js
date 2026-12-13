const express = require('express');
const app = express();
app.use(express.static('public'));
app.use(express.urlencoded({extended: true}));

const path = require('path');

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'))
});

app.post('/calculate-bmi', (req, res) => {
    const weight = req.body.weight
    const height = req.body.height

    const bmi = weight / (height * height)

    if (bmi < 18.5) {
        res.sendFile(path.join(__dirname, 'src', 'bmi-alert.html'))
    } else if (bmi >= 18.5 && bmi < 24.9) {
        res.sendFile(path.join(__dirname, 'src', 'bmi-alert.html'))
    } else if (bmi >= 25 && bmi < 29.9) {
        res.sendFile(path.join(__dirname, 'src', 'bmi-alert.html'))
    } else if (bmi >= 30) {
        res.sendFile(path.join(__dirname, 'src', 'bmi-alert.html'))
    }
});

app.listen(3000);