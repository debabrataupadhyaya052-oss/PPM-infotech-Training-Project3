import {useState} from "react";

import './App.css';
import Header from "./components/Header.jsx";
import TodoFrom from "./components/TodoFrom.jsx";
import TodoItem from "./components/TodoItem.jsx";
import TodoState from "./components/TodoState.jsx";

function App() {
   const [todos, setTodos] = useState([
    {id: 1, title: "This is my TO-Do App", completed: false},
    {id: 2, title: "This is my TO-Do App", completed: false},
    {id: 3, title: "This is my TO-Do App", completed: false}
   ]);

   //Create To-Do
   const addTodo = (title) => {
if(title.trim() === "") {
  alert("Please enter a valid title");
  return;
}

    const newTodo = {
      id: Date.now(),
      title: title,
      completed: false
    };
    setTodos([...todos, newTodo]);
   };

   //Delete To-Do
    const deleteTodo = (id) => {
      setTodos(todos.filter((todo) => todo.id !== id));
    };

    //Mark as complete
    const markComplete = (id) => {
      setTodos(
        todos.map((todo) =>
          todo.id === id ? {...todo, completed: true} : todo
        )
      );
    };  

   const toggleComplete = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? {...todo, completed: !todo.completed} : todo
      )
    );
   };
  return (
    <>
    <Headers />
    <TodoFrom />
    <TodoItem />
    <TodoState />
      </> 
  )
}

export defau