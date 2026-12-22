import { BrowserRouter, Routes, Route } from "react-router-dom";

import { Header } from "./components/Header";
import { ServicesPage } from "./pages/ServicesPage";
import { ProjectsPage } from "./pages/ProjectsPage";
import { GalleryPage } from "./pages/GalleryPage";
import { ContactPage } from "./pages/ContactPage";
import { AboutPage } from "./pages/AboutPage";
import { Footer } from "./components/Footer";
import { ScrollToTop } from "./components/ScrollToTop";
import { TrainingPage } from "./pages/TrainingPage";
import { HomePage } from "./pages/HomePage";

// Main App Component
const SamfortechWebsite = () => {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-[#04090d]">
        <Header />

        <main className="relative">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/gallery" element={<GalleryPage />} />
            <Route path="/training" element={<TrainingPage />} />
            <Route path="/contact" element={<ContactPage />} />
          </Routes>
        </main>

        <Footer />

        {/* Scroll to Top Button */}
        <ScrollToTop />
      </div>
    </BrowserRouter>
  );
};

export default SamfortechWebsite;
