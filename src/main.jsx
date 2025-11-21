
// import React from "react";
// import ReactDOM from "react-dom/client";
// import App from "./App";
// import './index.css'; // Tailwind CSS

// ReactDOM.createRoot(document.getElementById("root")).render(
//   <React.StrictMode>
//     <App />
//   </React.StrictMode>
// );
import React from 'react'
import ReactDOM from 'react-dom/client'
import AppRoutes from './App.jsx'
import {BrowserRouter} from 'react-router-dom'
import './index.css'  // <-- VERY IMPORTANT

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter> 
    <AppRoutes />
    </BrowserRouter>
  </React.StrictMode>,
);