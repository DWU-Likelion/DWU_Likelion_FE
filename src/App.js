import { useEffect } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import GlobalStyle from "./pages/GlobalStyles";
import Main from "./pages/Main";
import People from "./pages/People";
import Project from "./pages/Project";
import Recruit from "./pages/Recruit";
import ProjectDetail from "./pages/ProjectDetail";

// 페이지 이동 시 스크롤 최상단으로 초기화
const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />

      <Routes>
        <Route path="/" element={<Main />} />
        <Route path="/people" element={<People />} />
        <Route path="/project" element={<Project />} />
        <Route path="/recruit" element={<Recruit />} />
        <Route path="/project/:id" element={<ProjectDetail />} />
      </Routes>

      <GlobalStyle />
    </BrowserRouter>
  );
}

export default App;
