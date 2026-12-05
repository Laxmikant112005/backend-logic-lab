const express = require('express');
const std = require('./student_data.json')
const fs = require('fs');

const app = express()

app.use(express.json());
app.get('/', (req, res) => {
    const std_name = std.map((s) => {
        return s.name
    })
    res.end(`Well come to home page ! ... ${std_name}`)
})

app.post('/student', (req, res) => {
    const name = req.body;
    std.push(name)
    fs.writeFile("./student_data.json", JSON.stringify(std) ,(err) => {
        if(err){
            console.log("Sorry somting is going rongs ...");
        }

        res.end("Sucessfully added student .. ")
    })
})

// fix this code .. 
app.get('/student/:id', (req, res) => {
    console.log(req.params);
    res.end(`Succesfully comiplited you task ${req.params}`);
})
app.listen(2000, () => console.log("The server running at port 2000 .."));