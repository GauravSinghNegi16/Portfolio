import Sidebar from "./Components/Sidebar";
import Home from "./Pages/Home";
import AboutPage from "./Pages/AboutPage";
import ProjectPage from "./Pages/ProjectPage";
import TechStackPage from "./Pages/TechStackPage";
import ContactPage from "./Pages/ContactPage";
import { Routes, Route } from "react-router-dom";

function App() {
  return (
    <>
      <Sidebar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/projects" element={<ProjectPage />} />
        <Route path="/techstack" element={<TechStackPage />} />
        <Route path="/contact" element={<ContactPage />} />
      </Routes>
    </>
  );
}

export default App;
