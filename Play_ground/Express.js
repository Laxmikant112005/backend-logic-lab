const {std_list}= require("../student-management/student_data")
const express = require('express');
const app = express();
const std = std_list();

app.get('/', (req, res) =>{
    res.end("Well come to Home page .");
})

app.get('/about', (req, res) => {
    let id = Number(req.query.id);

    let student = std[id % std.length];

    let marks = Object.entries(student.marks)
        .map(([key, value]) => `${key}: ${value}`)
        .join(', ');

    res.end(`The user name is ${student.name} of age ${student.age}.
    The marks are: ${marks}`);
});

app.listen(2000, () => console.log("The server running at port 2000"))