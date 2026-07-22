const express = require('express');
const app = express();
const PORT = 3000;

//app.get('/', (req, res) => {
  //  res.send('My first web app with TS Academy. Well. its Amazing');
//});
app.use(express.json());

let nextId = 1;
const todos = [];

app.post('/createtodos', (req, res) => {
const { StudentName, Age, Gender, Department } = req.body;

const newtodo = {
    id: nextId++,
    StudentName,
    Age,
    Gender,
    Department,
    RegDate: new Date().toLocaleString('en-CA', { 
    year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit', hour12: true 
  }),
    Registered: true,
};
    todos.push(newtodo);

app.listen(PORT, () => {
    console.log(`Server is running on http://locahost:${PORT}`);
});

res.status(201).json(newtodo);
});

app.get('/getalltodos', (req, res) => {
res.json(todos);
});

app.get('/todos/:id', (req, res) => {
const todoid = parseInt(req.params.id);
const todo = todos.find((t) => t.id === todoid);

});

app.put('/todos/:id', (req, res) => {
const todoid = parseInt(req.params.id);
const { StudentName, Age, Gender, Department, RegDate, Registered } = req.body;

const todo = todos.find((t) => t.id === todoid);

if (!todo) {
  return res.status(404).json({error: "Student not found" })
}

todo.StudentName = StudentName;
todo.Age = Age;
todo.Gender = Gender;
todo.Department = Department;
todo.RegDate = RegDate;
todo.Registered = Registered;

res.json(todo);
});

app.patch('/todos/:id', (req, res) => {
  const todoid = parseInt(req.params.id)
  const todoIndex = todos.findIndex(s => s.id === todoid)
  
  if(todoIndex === -1){
    return res.status(404).json({message: "Student not found"})
  }
  
  todos[todoIndex] = {...todos[todoIndex],...req.body, id: todoid }
  
  res.json({message: "Student partially updated", student: todos[todoIndex]})
})

app.delete('/todos/:id', (req, res) => {
const todoid = parseInt(req.params.id);
const todoIndex = todos.findIndex((t) => t.id === todoid);
if (todoIndex === -1){

    return res.status(404).json({error: "Student not found" });
}

todo.splice(todoIndex, 1);
res.json({message: "Student deleted Successfully"});
});

app.listen(PORT, () => {
    console.log(`Server is running on http://locahost:${PORT}`);
});