import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const slides = [
    {
        image: '/assets/gallery/gallery-akademik-1.png',
        title: 'Wujudkan Masa Depan \nCemerlang Bersama Kami',
        desc: 'Mendidik generasi unggul yang siap kerja, mandiri, dan \nberkarakter melalui program keahlian berbasis industri.',
        buttonText: 'Daftar Sekarang'
    },
    {
        image: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80',
        title: 'Pusat Keunggulan \nGeologi & Pertambangan',
        desc: 'Fasilitas laboratorium kelas dunia dan kurikulum vokasi \nyang disesuaikan dengan kebutuhan industri modern.',
        buttonText: 'Pelajari Program'
    },
    {
        image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80',
        title: 'Beasiswa Pendidikan \nTerbaik Untuk Anda',
        desc: 'Kami menyediakan berbagai program beasiswa prestasi \ndan biaya pendidikan yang terjangkau secara inklusif.',
        buttonText: 'Info Beasiswa'
    }
];

const Hero = () => {
    const [currentSlide, setCurrentSlide] = useState(0);

    // Auto-play timer
    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % slides.length);
        }, 10000);
        return () => clearInterval(timer);
    }, []);

    const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);
    const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);

    return (
        <header
            className="relative flex items-center justify-center overflow-hidden"
            style={{
                width: '100%',
                minHeight: '100vh',
                paddingTop: '112px',
                backgroundColor: '#111827'
            }}
        >
            <AnimatePresence mode="popLayout">
                <motion.div
                    key={currentSlide}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 1 }}
                    className="absolute inset-0"
                    style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, zIndex: 0 }}
                >
                    {/* Background Image with Dark Overlay */}
                    <div
                        style={{
                            position: 'absolute',
                            inset: 0,
                            backgroundImage: `url('${slides[currentSlide].image}')`,
                            backgroundSize: 'cover',
                            backgroundPosition: 'center',
                            backgroundRepeat: 'no-repeat',
                        }}
                    >
                        <div style={{ position: 'absolute', inset: 0, backgroundColor: 'rgba(0,0,0,0.6)' }}></div>
                    </div>

                    {/* Content */}
                    <div className="container relative z-10 text-center h-full flex items-center justify-center" style={{ height: '100%' }}>
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
                            className="max-w-4xl flex flex-col items-center"
                            style={{ margin: '0 auto' }}
                        >
                            {/* Main Headline */}
                            <h1 className="text-4xl md:text-5xl font-extrabold text-white leading-tight mb-6 tracking-tight drop-shadow-md lg:text-6xl">
                                {slides[currentSlide].title.split('\n').map((line, i, arr) => (
                                    <React.Fragment key={i}>
                                        {line}
                                        {i < arr.length - 1 && <br className="hidden md:block" />}
                                    </React.Fragment>
                                ))}
                            </h1>

                            {/* Subtext */}
                            <p className="text-white opacity-90 text-lg md:text-xl leading-relaxed mb-10 font-medium drop-shadow-sm" style={{ maxWidth: '42rem' }}>
                                {slides[currentSlide].desc.split('\n').map((line, i, arr) => (
                                    <React.Fragment key={i}>
                                        {line}
                                        {i < arr.length - 1 && <br className="hidden md:block" />}
                                    </React.Fragment>
                                ))}
                            </p>

                            {/* CTA Button */}
                            <button className="btn btn-hero">
                                {slides[currentSlide].buttonText}
                            </button>
                        </motion.div>
                    </div>
                </motion.div>
            </AnimatePresence>

            {/* Navigation Controls */}
            <div className="absolute z-20 flex justify-between items-center w-full px-4 md:px-12 border-transparent" style={{ top: '50%', transform: 'translateY(-50%)' }}>
                <button
                    onClick={prevSlide}
                    className="flex justify-center items-center rounded-full text-white transition-all backdrop-blur-sm border-transparent"
                    style={{ width: '48px', height: '48px', backgroundColor: 'rgba(0,0,0,0.3)' }}
                    onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = 'rgba(0,0,0,0.6)'; }}
                    onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'rgba(0,0,0,0.3)'; }}
                >
                    <ChevronLeft size={28} />
                </button>
                <button
                    onClick={nextSlide}
                    className="flex justify-center items-center rounded-full text-white transition-all backdrop-blur-sm border-transparent"
                    style={{ width: '48px', height: '48px', backgroundColor: 'rgba(0,0,0,0.3)' }}
                    onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = 'rgba(0,0,0,0.6)'; }}
                    onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'rgba(0,0,0,0.3)'; }}
                >
                    <ChevronRight size={28} />
                </button>
            </div>

            {/* Dot Indicators */}
            <div className="absolute z-20 flex gap-3" style={{ bottom: '48px', left: '50%', transform: 'translateX(-50%)' }}>
                {slides.map((_, idx) => (
                    <button
                        key={idx}
                        onClick={() => setCurrentSlide(idx)}
                        className="transition-all duration-300"
                        style={{
                            height: '12px',
                            borderRadius: '999px',
                            backgroundColor: currentSlide === idx ? '#ffffff' : 'rgba(255,255,255,0.4)',
                            width: currentSlide === idx ? '32px' : '12px'
                        }}
                        onMouseEnter={(e) => { if (currentSlide !== idx) e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.7)'; }}
                        onMouseLeave={(e) => { if (currentSlide !== idx) e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.4)'; }}
                        aria-label={`Go to slide ${idx + 1}`}
                    />
                ))}
            </div>

        </header>
    );
};

export default Hero;
