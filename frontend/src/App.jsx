import { Route, Routes } from "react-router-dom";
import "./App.css";
import Home from "./pages/Home";
import Contacts from "./pages/Contacts";
import Servies from "./pages/Servies";
import About from "./pages/About";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

function App() {
  
 
  
  return (
    <div className="bg-linear-to-b from-blue-400 via-gray-100 to-blue-400">
       <Navbar/>

      <Routes>
        <Route path="/" element={<Home />} />
        {/* <Route path="/home" element={<Home />} /> */}
        <Route path="/about" element={<About />} />
        <Route path="/service" element={<Servies />} />
        <Route path="/contact" element={<Contacts />} />
      </Routes>
      <Footer/>
    </div>
  );
}

export default App;
