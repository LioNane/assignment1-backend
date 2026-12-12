const express = require('express');
const app = express();
app.use(express.json());

const students = [{ id: 1, name: 'Aida' }];

app.get('/', (req, res) => {
    res.send('Hello, Express!');
})
app.get('/students', (req, res) => {
    res.json(students);
});

app.post('/students', (req, res) => {
    const { name } = req.body;
    if (typeof name !== 'string' || !name.trim()) {
        return res.status(400).json({
            error: 'Name is required'
        });
    }
    const student = { id: students.length + 1, name };
    students.push(student);
    res.status(201).json(student);
});

app.listen(3000);