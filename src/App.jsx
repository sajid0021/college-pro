import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Products from "./pages/Products";
function App() {
  return (
    <Routes>
      <Route path="/" element={<Home name={"hitler"} Field={"hey welcome"} />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/about" element={<About />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/product" element={<Products/>}/>
    </Routes>
  );
}

export default App;
