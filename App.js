import React from "react";
import TodoList from "./TodoList";
import "./App.css";

export default function App() {
  return (
    <div className="app">
      <h1 style={{ textAlign: "center", marginTop: "20px" }}>Todo List App</h1>
      <TodoList />
    </div>
  );
}
