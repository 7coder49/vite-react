import { BrowserRouter, Route, Routes } from 'react-router-dom';
import './App.css'

function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<h1 className="bg-red-500">Home</h1>} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
