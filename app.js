const express = require('express');
const app = express();
app.use(express.json());
const students = [{ id: 1, name: 'Aida' }];
app.get('/', (req, res) => {
res.send('Hello, Express!');
});
app.get('/students', (req, res) => {
res.json(students);
});
[{"id":1,"name":"Aida"}]
app.listen(3000);