import { Routes, Route } from 'react-router-dom'

import { Dressing } from "./package/dressing/index.js";
import { Calendar } from "./package/calendrier/index.js";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Calendar />} />
      <Route path="/dressing" element={<Dressing />} />
      
    </Routes>
  )
}


export default App
