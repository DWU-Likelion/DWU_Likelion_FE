import { BrowserRouter, Route, Routes } from "react-router-dom";
import { useState, useEffect } from "react";
import GlobalStyle from "./pages/GlobalStyles";
import Main from "./pages/Main";
import People from "./pages/People";
import Project from "./pages/Project";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Main />} />
        <Route path="/People" element={<People />} />
        <Route path="/Project" element={<Project />} />
      </Routes>
      <GlobalStyle />
    </BrowserRouter>
  );
}

export default App;
