import React from 'react';
import { BrowserRouter as Router, Routes, Route, Outlet } from 'react-router-dom';
import { motion } from 'framer-motion';

// Komponen Utama HomePage
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import InformasiPenting from './components/InformasiPenting';
import VideoSambutan from './components/VideoSambutan';
import KunjungiKami from './components/KunjungiKami';
import Footer from './components/Footer';

// Layout Wrapper dengan Header & Footer
const PublicLayout = () => (
  <div className="min-h-screen flex flex-col">
    <Navbar />
    <main className="flex-grow">
      <Outlet />
    </main>
    <Footer />
  </div>
);

// Halaman Beranda (Home Landing Page)
const Home = () => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ duration: 0.5 }}
  >
    <Hero />
    <InformasiPenting />
    <VideoSambutan />
    <KunjungiKami />
  </motion.div>
);

function App() {
  return (
    <Router>
      <Routes>
        <Route element={<PublicLayout />}>
          <Route path="/" element={<Home />} />
          {/* Semua sub-halaman lain telah dihapus untuk dikembangkan ulang sebagai web Politeknik */}
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
