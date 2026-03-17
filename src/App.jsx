import { BrowserRouter, Routes, Route } from "react-router-dom";
import './App.css'
import Card from './Card'
import Footer from './Footer'
import About from "./About";
import Navbar from "./Navbar";
import Middle from "./Middle";
import Tourtitle from "./Tourtitle";

function App() {


  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<><Navbar /> <Middle /><Tourtitle /><Card /><Footer /></>} />
          <Route path="/destination" element={<><Navbar /> <Tourtitle /><Card /></>} />
          <Route path="/about" element={<><Navbar /><About /></>} />
          <Route path="/contact" element={<><Navbar /><Footer /></>} />
        </Routes>

      </BrowserRouter>

    </>
  )
}

export default App
