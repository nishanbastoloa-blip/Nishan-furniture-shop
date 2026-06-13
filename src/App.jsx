import React from "react";
import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Products from "./pages/Products";
import Reviews from "./pages/Reviews";
import Navbar from "./pages/Navbar";

function App() {
  return (
    <>
      <Navbar />

      
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/product" element={<Products />} />
          <Route path="/review" element={<Reviews />} />
        </Routes>
      
    </>
  );
}

export default App;