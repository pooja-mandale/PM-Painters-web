import type { FC } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import NavBar from "./pages/NavBar";
import Home from "./pages/Home";
import NavBar from "./pages/Navbar";
import Footer from "./pages/Footer";
import Faq from "./pages/Faq";
import Services from "./pages/Services";
import Contact from "./pages/Contact";
import Blog from "./pages/Blog";
import NewsDetail from "./pages/NewsDetails";
import ProjectDetail from "./pages/ProjectDetail";


const App: FC = () => {
  return (
    <Router>
      {/* Common Navbar */}
      <NavBar />

      {/* Page Routes */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/faq" element={<Faq />} />
        <Route path="/services" element={<Services />} />
        <Route path="/footer" element={<Footer />} />
        <Route path="/news/:id" element={<NewsDetail />} />
          <Route path="/project/:id" element={<ProjectDetail />} />
      </Routes>
    </Router>
  );
};

export default App;