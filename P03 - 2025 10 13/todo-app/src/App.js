import React, {useState} from "react";
import "./App.css";
import TodoForm from "./TodoForm";
import TodoItem from "./Todoitem";

function App() {
  const [todos, setTodos] = useState([
    { id: 1, text: "Learn React", completed: false },
    { id: 2, text: "Build a Todo App", completed: false },
  ]);

  const addTodo = (text) => {
    const newTodo = { 
      id: Date.now(), 
      text: text,
      completed: false 
    };
    setTodos([...todos, newTodo]);
  };

  const toggleComplete = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };
  
  return (
    <div className="App">
      <div className="container">
        <h1>My To-Do List</h1>
        <TodoForm addTodo={addTodo} />
        <ul>
          {todos.map((todo) => (

            <TodoItem
              key={todo.id}
              todo={todo}
              toggleComplete={toggleComplete}
              deleteTodo={deleteTodo}
            />
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;
