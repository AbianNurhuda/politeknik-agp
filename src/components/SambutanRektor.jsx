import React from 'react';
import { motion } from 'framer-motion';

const SambutanRektor = () => {
    return (
        <section
            id="sambutan-rektor"
            style={{
                background: '#ffffff',
                borderBottom: '1px solid #f1f5f9',
                padding: '80px 24px',
            }}
        >
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
                style={{
                    maxWidth: '720px',
                    margin: '0 auto',
                    textAlign: 'center',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '24px',
                }}
            >
                {/* Judul */}
                <h2
                    style={{
                        fontFamily: "'Georgia', 'Times New Roman', serif",
                        fontSize: 'clamp(28px, 5vw, 42px)',
                        fontWeight: 700,
                        color: '#0f172a',
                        margin: 0,
                        letterSpacing: '-0.01em',
                    }}
                >
                    Selamat Datang
                </h2>

                {/* Garis pembatas tipis */}
                <div style={{ width: '48px', height: '2px', background: '#cbd5e1', borderRadius: '2px' }} />

                {/* Paragraf sambutan */}
                <p
                    style={{
                        fontSize: 'clamp(14px, 2vw, 17px)',
                        color: '#475569',
                        lineHeight: '1.85',
                        margin: 0,
                        fontFamily: "'Georgia', serif",
                        fontStyle: 'italic',
                    }}
                >
                    Politeknik Geologi dan Pertambangan AGP hadir sebagai lembaga pendidikan tinggi vokasi yang berkomitmen
                    mencetak tenaga ahli unggul di bidang geologi dan pertambangan. Kami terus berinovasi dalam kurikulum,
                    fasilitas, dan kemitraan industri demi masa depan mahasiswa yang cemerlang dan berdaya saing global.
                </p>

                {/* Tanda Tangan */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    style={{ marginTop: '8px' }}
                >
                    <img
                        src="/signature_rektor.png"
                        alt="Tanda Tangan Rektor"
                        style={{
                            height: '72px',
                            width: 'auto',
                            objectFit: 'contain',
                            opacity: 0.85,
                            filter: 'grayscale(20%)',
                        }}
                    />
                    <p
                        style={{
                            fontSize: '13px',
                            color: '#94a3b8',
                            marginTop: '8px',
                            letterSpacing: '0.04em',
                            textTransform: 'uppercase',
                            fontFamily: "'Inter', sans-serif",
                        }}
                    >
                        Direktur Politeknik AGP
                    </p>
                </motion.div>
            </motion.div>
        </section>
    );
};

export default SambutanRektor;
