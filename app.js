const express = require('express');
const app = express();
app.use(express.static('public'));
app.use(express.urlencoded({extended: true}));

const path = require('path');
const fs = require('fs')

function sendResultPage(res, statusCode, cssClass, message){
    const filePath = path.join(__dirname, 'src', 'bmi-result.html');
    let htmlFile = fs.readFileSync(filePath, 'utf-8');

    htmlFile = htmlFile.replace('{{CLASS}}', cssClass);
    htmlFile = htmlFile.replace('{{MESSAGE}}', message);

    res.status(statusCode).send(htmlFile);
}

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'))
});

app.post('/calculate-bmi', (req, res) => {
    const weight = parseFloat(req.body.weight);
    const height = parseFloat(req.body.height);

    if (isNaN(weight) || isNaN(height) || weight <= 0 || height <= 0){
        return sendResultPage(res, 400, 'obese', 'Please enter positive numbers for weight and height!')
    }

    const bmi = weight / (height * height);

    let category = '';
    let cssClass = '';

    if (bmi < 18.5) {
        category = 'Underweight';
        cssClass = 'underweight';
    } else if (bmi < 25) {
        category = 'Normal weight';
        cssClass = 'normal';
    } else if (bmi < 30) {
        category = 'Overweight';
        cssClass = 'overweight';
    } else {
        category = 'Obese';
        cssClass = 'obese';    
    }

    sendResultPage(res, 200, cssClass, `Your BMI is ${bmi.toFixed(2)} ${category}`)
});

app.listen(3000);