import React from 'react';
import { motion } from 'framer-motion';
import { Play } from 'lucide-react';

const VideoSambutan = () => {
    return (
        <section className="section bg-subtle border-b" style={{ borderColor: 'var(--border-light)' }}>
            <div className="container">
                <div className="flex flex-col md:flex-row items-center gap-12" style={{ gap: '48px' }}>

                    {/* Text Section / Pesan Sambutan */}
                    <div className="flex-grow md:w-1/2" style={{ flex: 1 }}>
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                        >
                            <div className="text-xs font-bold text-muted uppercase tracking-widest mb-4">Sambutan Direktur</div>
                            <h2 className="text-3xl md:text-4xl font-bold mb-6 tracking-tight leading-tight">Menjadi Politeknik <br />Berkualitas Global</h2>
                            <p className="text-primary text-base mb-8 leading-relaxed">
                                "Politeknik Geologi dan Pertambangan AGP berkomitmen mendidik talenta unggul yang siap berkarya di industri. Kurikulum dirancang khusus agar mahasiswa tidak sekadar memahami teori, namun juga andal dalam praktik nyata."
                            </p>
                            <div className="flex items-center gap-4 border-t pt-6" style={{ borderColor: 'var(--border-light)' }}>
                                <div className="bg-white border" style={{ width: '56px', height: '56px', borderRadius: '50%', borderColor: 'var(--border-light)', overflow: 'hidden' }}>
                                    {/* Placeholder foto rektor/direktur */}
                                    <img
                                        src="https://ui-avatars.com/api/?name=Direktur+AGP&background=111827&color=ffffff&bold=true"
                                        alt="Direktur"
                                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                    />
                                </div>
                                <div>
                                    <h4 className="font-bold text-active" style={{ fontSize: '15px' }}>Taufik Ridwan, S.T., M.M.</h4>
                                    <p className="text-xs text-muted mt-1">Direktur Polgeta AGP</p>
                                </div>
                            </div>
                        </motion.div>
                    </div>

                    {/* Native Video Player */}
                    <div className="md:w-1/2 flex justify-center lg:justify-end" style={{ flex: 1, width: '100%' }}>
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                            style={{
                                width: '100%',
                                maxWidth: '640px', // Lebar untuk video landscape
                                borderRadius: '16px',
                                overflow: 'hidden',
                                boxShadow: 'var(--shadow-lg)',
                                backgroundColor: '#000',
                                aspectRatio: '16/9'
                            }}
                        >
                            <video
                                src="/assets/sambutan-direktur.mp4"
                                controls
                                autoPlay
                                muted
                                loop
                                playsInline
                                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                            >
                                Browser Anda tidak mendukung pemutar video ini.
                            </video>
                        </motion.div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default VideoSambutan;
