import Header from "./components/Header";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import './App.css';
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Students from "./pages/Students";
import Courses from "./pages/Courses";
import Contact from "./pages/Contact";

function App(){
  return(
    <div>
      <BrowserRouter>
      <Header/>
      <Navbar/>
      <Routes>
        <Route path ="/" element ={<Home/>} />
        <Route path ="/Students" element ={<Students/>} />
        <Route path ="/Courses" element ={<Courses/>} />
        <Route path ="/Contact" element ={<Contact/>} />
      </Routes>
      <Footer/>
      </BrowserRouter>
    </div>
  );
}
export default App;

