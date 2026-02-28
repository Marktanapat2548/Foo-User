"use client";
import { useEffect, useState } from "react";


const User = () => {
  const [users, setUsers] = useState([]);
  const url = "https://jsonplaceholder.typicode.com/users";

  useEffect(() => {
    const fetchUsers = async () => {
      const res = await fetch(url);
      const data = await res.json();
      setUsers(data);
      console.log(data);
    };
    fetchUsers();
  }, []);

  return (
    <ul>
      {users.map((user) => (
        <li key={user.id}>{user.name}</li>
      ))}
    </ul>
  );
};


const TodoList = () => { 
  const [todos, setTodos] = useState([]); 
  const url = "https://jsonplaceholder.typicode.com/todos"; 

  useEffect(() => {
    const fetchTodos = async () => {
      const res = await fetch(url);
      const data = await res.json();
      setTodos(data); 
      console.log(data);
    };
    fetchTodos();
  }, []);

  return (
    <ul>
      {todos.map((todo) => (
        <li key={todo.id}>{todo.title}</li>
      ))}
    </ul>
  );
};

const UserPage = () => {
  return (
    <div>
      <h1>User List</h1>
      <User />
      <hr />
      <h1>Todo List</h1>
      <TodoList />
    </div>
  );
};

export default UserPage;