import React from 'react';
import { MapPin, Phone, Mail } from 'lucide-react';
import { motion } from 'framer-motion';

const WhatsappIcon = () => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>
    </svg>
);

const campuses = [
    {
        id: 1,
        label: 'Kampus 1',
        subtitle: 'Rektorat & Pusat Administrasi',
        address: 'Jl. Sriwijaya No. 119, Kota Bandung\nJawa Barat',
        whatsapp: '0859-9806-1117',
        email: 'info@polgeta.ac.id',
        mapSrc: 'https://maps.google.com/maps?q=Jl.%20Sriwijaya%20No.%20119%2C%20Bandung&t=&z=15&ie=UTF8&iwloc=&output=embed',
        accentColor: '#3b82f6',
        accentBg: '#eff6ff',
        badgeColor: '#1d4ed8',
    },
    {
        id: 2,
        label: 'Kampus 2',
        subtitle: 'Pusat Laboratorium & Tambang',
        address: 'Papanggungan, RT.001/RW.006, Jelegong\nKec. Rancaekek, Kab. Bandung - Jawa Barat, 40394',
        whatsapp: '0812-3456-7890',
        email: 'lab@polgeta.ac.id',
        mapSrc: 'https://maps.google.com/maps?q=Papanggungan%2C%20Jelegong%2C%20Kec.%20Rancaekek%2C%20Bandung%2C%20Jawa%20Barat%2040394&t=&z=15&ie=UTF8&iwloc=&output=embed',
        accentColor: '#f59e0b',
        accentBg: '#fffbeb',
        badgeColor: '#b45309',
    },
];

const CampusCard = ({ campus, delay }) => (
    <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay }}
        style={{
            flex: 1,
            minWidth: 0,
            borderRadius: '28px',
            border: '1px solid #e2e8f0',
            overflow: 'hidden',
            background: '#ffffff',
            boxShadow: '0 4px 32px rgba(0,0,0,0.06)',
            display: 'flex',
            flexDirection: 'column',
        }}
    >
        {/* Header Kartu */}
        <div style={{ padding: '28px 28px 24px', borderBottom: '1px solid #f1f5f9' }}>
            <span
                style={{
                    display: 'inline-block',
                    fontSize: '11px',
                    fontWeight: 700,
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                    color: campus.badgeColor,
                    background: campus.accentBg,
                    borderRadius: '999px',
                    padding: '4px 12px',
                    marginBottom: '12px',
                }}
            >
                {campus.label}
            </span>
            <h3 style={{ fontSize: '20px', fontWeight: 700, color: '#0f172a', margin: 0 }}>
                {campus.subtitle}
            </h3>
        </div>

        {/* Peta */}
        <div style={{ width: '100%', height: '280px', flexShrink: 0 }}>
            <iframe
                title={`Map ${campus.label}`}
                src={campus.mapSrc}
                style={{ width: '100%', height: '100%', border: 0, display: 'block' }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
            />
        </div>

        {/* Info */}
        <div style={{ padding: '24px 28px 28px', display: 'flex', flexDirection: 'column', gap: '16px' }}>

            {/* Alamat */}
            <div style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
                <div style={{
                    width: '40px', height: '40px', borderRadius: '12px', flexShrink: 0,
                    background: campus.accentBg, display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                    <MapPin size={18} style={{ color: campus.accentColor }} />
                </div>
                <div>
                    <p style={{ fontSize: '12px', fontWeight: 600, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '4px' }}>Alamat</p>
                    <p style={{ fontSize: '14px', color: '#334155', lineHeight: '1.6', margin: 0, whiteSpace: 'pre-line' }}>
                        {campus.address}
                    </p>
                </div>
            </div>

            {/* WhatsApp */}
            <div style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
                <div style={{
                    width: '40px', height: '40px', borderRadius: '12px', flexShrink: 0,
                    background: '#f0fdf4', display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                    <WhatsappIcon />
                </div>
                <div>
                    <p style={{ fontSize: '12px', fontWeight: 600, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '4px' }}>WhatsApp</p>
                    <a
                        href={`https://wa.me/62${campus.whatsapp.replace(/[^0-9]/g, '').slice(1)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{ fontSize: '15px', fontWeight: 700, color: '#16a34a', textDecoration: 'none' }}
                    >
                        {campus.whatsapp}
                    </a>
                </div>
            </div>

            {/* Email */}
            <div style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
                <div style={{
                    width: '40px', height: '40px', borderRadius: '12px', flexShrink: 0,
                    background: '#f8fafc', display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                    <Mail size={18} style={{ color: '#64748b' }} />
                </div>
                <div>
                    <p style={{ fontSize: '12px', fontWeight: 600, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '4px' }}>Email</p>
                    <a
                        href={`mailto:${campus.email}`}
                        style={{ fontSize: '14px', color: '#475569', textDecoration: 'none' }}
                    >
                        {campus.email}
                    </a>
                </div>
            </div>

        </div>
    </motion.div>
);

const KunjungiKami = () => {
    return (
        <section className="section bg-white" id="kunjungi-kami">
            <div className="container">

                {/* Judul */}
                <div className="mb-16 text-center flex flex-col items-center">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4 tracking-tight">Kunjungi Kampus Kami</h2>
                    <p className="text-muted text-base max-w-2xl mx-auto">
                        Dua titik lokasi kampus strategis untuk mendukung kegiatan akademik dan laboratorium yang optimal.
                    </p>
                </div>

                {/* Grid 2 Kampus Side by Side */}
                <div style={{ display: 'flex', gap: '28px', flexWrap: 'wrap' }}>
                    {campuses.map((campus, i) => (
                        <CampusCard key={campus.id} campus={campus} delay={i * 0.15} />
                    ))}
                </div>

            </div>
        </section>
    );
};

export default KunjungiKami;
