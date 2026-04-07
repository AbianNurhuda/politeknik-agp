import React from 'react';
import { NavLink } from 'react-router-dom';
import { Mail, Phone, MapPin, Facebook, Instagram, Youtube } from 'lucide-react';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer style={{
            paddingTop: '96px',
            paddingBottom: '32px',
            backgroundColor: '#f8f9fa',
            borderTop: '1px solid #e2e8f0',
        }}>
            <div className="container">
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                    gap: '64px',
                    marginBottom: '80px',
                }}>
                    {/* Brand Section */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                        <NavLink to="/" style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none' }}>
                            <img src="/assets/logo.png" alt="Logo Polgeta AGP" style={{ height: '40px', width: 'auto', objectFit: 'contain' }} />
                            <span style={{ fontSize: '15px', fontWeight: 700, color: '#1e293b' }}>Polgeta AGP</span>
                        </NavLink>
                        <p style={{ fontSize: '14px', color: '#64748b', lineHeight: '1.7', maxWidth: '280px' }}>
                            Mencetak generasi ahli madya terapan yang cerdas, inovatif, dan siap bersaing di bidang Geologi dan Pertambangan.
                        </p>
                        <div style={{ display: 'flex', gap: '12px' }}>
                            {[
                                { Icon: Facebook, label: 'Facebook' },
                                { Icon: Instagram, label: 'Instagram' },
                                { Icon: Youtube, label: 'YouTube' },
                            ].map(({ Icon, label }, idx) => (
                                <button
                                    key={idx}
                                    aria-label={label}
                                    style={{
                                        width: '40px', height: '40px',
                                        borderRadius: '50%',
                                        backgroundColor: '#e2e8f0',
                                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                                        color: '#475569',
                                        border: 'none', cursor: 'pointer',
                                        transition: 'all 0.2s ease',
                                    }}
                                    onMouseEnter={e => { e.currentTarget.style.backgroundColor = '#0f172a'; e.currentTarget.style.color = '#fff'; }}
                                    onMouseLeave={e => { e.currentTarget.style.backgroundColor = '#e2e8f0'; e.currentTarget.style.color = '#475569'; }}
                                >
                                    <Icon size={18} />
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Contact Info */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                        <h3 style={{ fontSize: '15px', fontWeight: 700, color: '#1e293b', margin: 0 }}>Hubungi Kami</h3>
                        <ul style={{ display: 'flex', flexDirection: 'column', gap: '16px', listStyle: 'none', padding: 0, margin: 0 }}>
                            {[
                                { icon: <MapPin size={18} />, text: 'Jl. Sriwijaya No. 119,\nBandung, Jawa Barat' },
                                { icon: <Phone size={18} />, text: '0859-9806-1117' },
                                { icon: <Mail size={18} />, text: 'info@polgeta.ac.id' },
                            ].map(({ icon, text }, idx) => (
                                <li key={idx} style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                                    <span style={{ color: '#94a3b8', marginTop: '2px', flexShrink: 0 }}>{icon}</span>
                                    <span style={{ fontSize: '14px', color: '#64748b', lineHeight: '1.6', whiteSpace: 'pre-line' }}>{text}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Quick Links */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                        <h3 style={{ fontSize: '15px', fontWeight: 700, color: '#1e293b', margin: 0 }}>Tautan Cepat</h3>
                        <ul style={{ display: 'flex', flexDirection: 'column', gap: '12px', listStyle: 'none', padding: 0, margin: 0 }}>
                            {[
                                { label: 'PMB Online 2026', path: '/admisi/pmb' },
                                { label: 'Program Studi', path: '/akademik/geologi' },
                                { label: 'Kunjungi Kampus', path: '/#kunjungi-kami' },
                                { label: 'Hubungi Kami', path: '/profil/kontak' },
                            ].map(({ label, path }) => (
                                <li key={label}>
                                    <NavLink
                                        to={path}
                                        style={{ fontSize: '14px', color: '#64748b', textDecoration: 'none', transition: 'color 0.2s ease' }}
                                        onMouseEnter={e => e.currentTarget.style.color = '#0f172a'}
                                        onMouseLeave={e => e.currentTarget.style.color = '#64748b'}
                                    >
                                        {label}
                                    </NavLink>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Copyright */}
                <div style={{ paddingTop: '32px', borderTop: '1px solid #e2e8f0', textAlign: 'center' }}>
                    <p style={{ fontSize: '13px', color: '#94a3b8', margin: 0 }}>
                        &copy; {currentYear} Politeknik Geologi dan Pertambangan AGP. Developed with Pride.
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
