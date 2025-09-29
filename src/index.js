import React from 'react';
import ReactDOM from "react-dom";
import { createRoot } from 'react-dom/client';
import "./App.css";

import TodoApp from "./components/TodoApp";

const container = document.getElementById('root');
const root = createRoot(container);
root.render(<TodoApp />);