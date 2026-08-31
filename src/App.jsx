import React from "react";

import Navbar from "./components/navbar";
import Footer from "./components/footer";

import { Routes, Route } from "react-router-dom";

import Home from "./pages/home";
import About from "./pages/about";
import Team from "./pages/team";
import Contact from "./pages/contact";

const App = () => {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/team" element={<Team />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>

      <Footer />
    </>
  );
};

export default App;
