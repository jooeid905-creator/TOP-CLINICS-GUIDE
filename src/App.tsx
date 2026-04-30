import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import HomePage from './pages/HomePage';
import ClinicsPage from './pages/ClinicsPage';
import ClinicDetailsPage from './pages/ClinicDetailsPage';
import ConfirmationPage from './pages/ConfirmationPage';
import JoinPartnerPage from './pages/JoinPartnerPage';
import BlogPage from './pages/BlogPage';
import FloatingSupport from './components/ui/FloatingSupport';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col selection:bg-primary selection:text-white">
        <Header />
        <main className="flex-grow">
          <AnimatePresence mode="wait">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/clinics" element={<ClinicsPage />} />
              <Route path="/clinic/:id" element={<ClinicDetailsPage />} />
              <Route path="/confirmation" element={<ConfirmationPage />} />
              <Route path="/join" element={<JoinPartnerPage />} />
              <Route path="/blog" element={<BlogPage />} />
            </Routes>
          </AnimatePresence>
        </main>
        <Footer />
        <FloatingSupport />
      </div>
    </Router>
  );
}
