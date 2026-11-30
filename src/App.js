import { BrowserRouter, Route, Routes } from "react-router-dom";
import { useState, useEffect } from "react";
import GlobalStyle from "./pages/GlobalStyles";
import Main from "./pages/Main";
import People from "./pages/People";
import Project from "./pages/Project";
import Recruit from "./pages/Recruit";
import About from "./pages/About";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Main />} />
        <Route path="/People" element={<People />} />
        <Route path="/Project" element={<Project />} />
        <Route path="/Recruit" element={<Recruit />} />
        <Route path="/About" element={<About />} />
      </Routes>
      <GlobalStyle />
    </BrowserRouter>
  );
}

export default App;
