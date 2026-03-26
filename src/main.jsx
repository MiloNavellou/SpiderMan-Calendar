import { StrictMode } from "react";
//import { createRoot } from "react-dom/client";
import "./index.css";

import { Dressing } from "./package/dressing/index.js";
import { Calendar } from "./package/calendrier/index.js";


import '@radix-ui/themes/styles.css'
import { Theme } from '@radix-ui/themes'

import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from "./App.jsx";

/*createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Calendar />
  </StrictMode>
);*/

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
)