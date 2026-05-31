import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { Header } from "./Header.jsx";
import { App } from "./ProjectCard.jsx";
import { Counter } from "./Counter.jsx";
import { Panel } from "./Panel.jsx";
import { TodoList } from "./TodoList.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Header />
    <App />
    <Counter />
    {/* <Panel /> */}
    <TodoList />
  </StrictMode>,
);
