const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// In-memory todo storage (will be replaced with MongoDB later)
let todos = [];
let todoIdCounter = 1;

// Routes
// Get all todos
app.get('/api/todos', (req, res) => {
  res.json({ todos });
});

// Create a new todo
app.post('/api/todos', (req, res) => {
  const { title } = req.body;
  if (!title || title.trim() === '') {
    return res.status(400).json({ error: 'Title is required' });
  }
  
  const newTodo = {
    _id: todoIdCounter++,
    title: title.trim(),
    completed: false,
    createdAt: new Date()
  };
  
  todos.push(newTodo);
  res.status(201).json({ todo: newTodo });
});

// Update a todo (mark as complete/incomplete)
app.put('/api/todos/:id', (req, res) => {
  const { id } = req.params;
  const { completed, title } = req.body;
  
  const todo = todos.find(t => t._id === parseInt(id));
  if (!todo) {
    return res.status(404).json({ error: 'Todo not found' });
  }
  
  if (completed !== undefined) {
    todo.completed = completed;
  }
  if (title !== undefined) {
    todo.title = title;
  }
  
  res.json({ todo });
});

// Delete a todo
app.delete('/api/todos/:id', (req, res) => {
  const { id } = req.params;
  const index = todos.findIndex(t => t._id === parseInt(id));
  
  if (index === -1) {
    return res.status(404).json({ error: 'Todo not found' });
  }
  
  const deletedTodo = todos.splice(index, 1);
  res.json({ todo: deletedTodo[0] });
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
