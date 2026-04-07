import React from 'react';
import { motion } from 'framer-motion';
import { Bell, Calendar, Megaphone } from 'lucide-react';

const InformasiPenting = () => {
    const infos = [
        { type: 'Pendaftaran', title: 'Penerimaan Gelombang 2', date: '30 Agustus 2026', icon: <Megaphone size={24} style={{ color: 'var(--text-active)' }} />, desc: 'Pendaftaran gelombang 2 kini telah dibuka. Segera daftarkan diri Anda dan raih masa depan.' },
        { type: 'Akademik', title: 'Jadwal UAS Genap', date: '15 September 2026', icon: <Calendar size={24} style={{ color: 'var(--text-active)' }} />, desc: 'Persiapkan diri Anda untuk Ujian Akhir Semester luring di kampus utama.' },
        { type: 'Pengumuman', title: 'Pemeliharaan SIAKAD', date: '21 September 2026', icon: <Bell size={24} style={{ color: 'var(--text-active)' }} />, desc: 'Sistem sedang libur sehari untuk perbaikan layanan akademik mahasiswa.' },
    ];

    return (
        <section className="section bg-white border-b" style={{ borderColor: 'var(--border-light)' }}>
            <div className="container">
                <div className="mb-12 text-center flex flex-col items-center">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4 tracking-tight">Informasi Penting</h2>
                    <p className="text-muted text-base max-w-2xl mx-auto" style={{ maxWidth: '600px' }}>Dapatkan berita dan pengumuman akademik terbaru seputar kegiatan instansi kami.</p>
                </div>
                
                <div className="grid md:grid-cols-3 gap-6" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))' }}>
                    {infos.map((info, idx) => (
                        <motion.div 
                            key={idx} 
                            whileHover={{ y: -5 }}
                            transition={{ duration: 0.2 }}
                            className="bg-subtle border" 
                            style={{ 
                                padding: '24px', 
                                borderRadius: '12px', 
                                borderColor: 'var(--border-light)',
                                display: 'flex', flexDirection: 'column'
                            }}
                        >
                            <div className="bg-white border mb-4" style={{ 
                                width: '48px', height: '48px', borderRadius: '8px', 
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                borderColor: 'var(--border-light)'
                            }}>
                                {info.icon}
                            </div>
                            <div className="text-xs font-bold text-muted uppercase tracking-widest mb-2">{info.type}</div>
                            <h3 className="text-xl font-bold mb-2">{info.title}</h3>
                            <p className="text-sm text-muted mb-4" style={{ flexGrow: 1 }}>{info.desc}</p>
                            <div className="mt-auto">
                                <div className="text-xs font-medium text-active bg-white border" style={{ padding: '4px 12px', borderRadius: '999px', display: 'inline-block', borderColor: 'var(--border-light)' }}>
                                    {info.date}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default InformasiPenting;
