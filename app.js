require('dotenv').config();
const express = require('express');
const app = express();

//Parse JSON Bodies--JSON Middleware
app.use(express.json());


//IN MEMORY DATA STORE
let todos = [
    {id: 1, task: 'Learn JS', completed: false},
    {id: 2, task: 'Build CRUD API', completed: true},
];


//End Point

//Getting all the todos
app.get('/todos', (req, res) => {
    res.status(200).json(todos); //Send Array as JSON
});


//Getting a single todo by ID
app.get('/todos/:id', (req, res) => {
    const id = parseInt(req.params.id); //Extract ID from URL and Convert to Integer

    const todo = todos.find(todo => todo.id === id); //Find the todo with the matching ID
    //Error Handling for the id which is not present in the array
    if (!todo) {
        return res.status(404).json({ message: 'Todo not found' });
    }
    res.status(200).json(todo);
});


//Posting a new todo

app.post('/todos', (req, res) => {
    const { task } = req.body;
    if (!task) {
        return res.status(400).json({ message: 'Task is required' });
    }
    const newTodo = {
    id: todos.length + 1, //Generate a new ID based on the length of the array
    task,
    completed: false
    };
    todos.push(newTodo);
    res.status(201).json(newTodo);
});



//Put Request to update a todo
app.put('/todos/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const todo =todos.find(todo => todo.id === id);
    if (!todo) {
        return res.status(404).json({ message: 'Todo not found' });
    }
    todo.task = req.body.task || todo.task; //Update the task if provided, otherwise keep the existing task
    res.json(todo);
});



//Delete a todo
app.delete('/todos/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const index = todos.findIndex(todo => todo.id === id);
    if (index === -1) {
        return res.status(404).json({ message: 'Todo not found' });
    }
    todos.splice(index, 1);
    res.json({ message: 'Todo deleted' });
});


const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);//Callback Function
});