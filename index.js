const express = require('express');

const app = express();

app.use(express.json())

let tasks = ["Hello"]

app.get('/', (req, res) => {
    res.json(tasks);
})

app.post('/task', (req, res) => {
    const task = req.body.task;
    tasks.push(task);
    res.json(201).send({ task });
})

app.delete('/task/:id', (req, res) => {
    const ind = req.params.id;
    tasks.splice(ind, 1);
    res.json(200);
})

app.listen(5000, () => {
    console.log("SErver listeninng/....!");
}
)
