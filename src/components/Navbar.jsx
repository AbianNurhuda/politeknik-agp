import React, { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

/* ─── FlyoutTrigger — item yang membuka panel submenu ke samping ─────── */
const FlyoutTrigger = ({ name, submenu, isActive, onEnter, onLeave, alignRight }) => (
  <div
    className={`dd-item dd-flyout${isActive ? ' dd-item-hovered' : ''}`}
    onMouseEnter={onEnter}
    onMouseLeave={onLeave}
    style={{ position: 'relative' }}
  >
    <span>{name}</span>
    <ChevronRight size={13} className="dd-flyout-icon" />

    <AnimatePresence>
      {isActive && (
        <motion.div
          className="dd-card"
          initial={{ opacity: 0, x: alignRight ? -8 : 8, scale: 0.97 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          exit={{ opacity: 0, x: alignRight ? -4 : 4, scale: 0.97 }}
          transition={{ duration: 0.15, ease: 'easeOut' }}
          style={{
            position: 'absolute',
            top: '-8px',
            zIndex: 101,
            ...(alignRight ? { right: 'calc(100% + 8px)' } : { left: 'calc(100% + 8px)' }),
          }}
        >
          {submenu.map((sub, i) => (
            <NavLink
              key={i}
              to={sub.path}
              className={({ isActive }) => `dd-item${isActive ? ' dd-item-active' : ''}`}
            >
              {sub.name}
            </NavLink>
          ))}
        </motion.div>
      )}
    </AnimatePresence>
  </div>
);

/* ─── renderDropdownItems — render items sesuai tipe ────────────────── */
const renderDropdownItems = (items, activeSubmenu, setActiveSubmenu, alignRight) =>
  items.map((dropItem, i) => {
    // Tipe 1: item dengan flyout submenu
    if (dropItem.submenu) {
      return (
        <FlyoutTrigger
          key={i}
          name={dropItem.name}
          submenu={dropItem.submenu}
          isActive={activeSubmenu === i}
          onEnter={() => setActiveSubmenu(i)}
          onLeave={() => setActiveSubmenu(null)}
          alignRight={alignRight}
        />
      );
    }

    // Tipe 2: group header + items
    if (dropItem.group) {
      return (
        <div key={i}>
          {i > 0 && <div className="dd-divider" />}
          <div className="dd-group-label">{dropItem.group}</div>
          {dropItem.items.map((sub, si) => (
            <NavLink
              key={si}
              to={sub.path}
              className={({ isActive }) => `dd-item${isActive ? ' dd-item-active' : ''}`}
            >
              {sub.name}
            </NavLink>
          ))}
        </div>
      );
    }

    // Tipe 3: link biasa
    return (
      <NavLink
        key={i}
        to={dropItem.path}
        className={({ isActive }) => `dd-item${isActive ? ' dd-item-active' : ''}`}
      >
        {dropItem.name}
      </NavLink>
    );
  });

/* ─── Navbar ─────────────────────────────────────────────────────────── */
const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [activeSubmenu, setActiveSubmenu] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80);
      if (window.scrollY > 80) setActiveDropdown(null);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
    setActiveDropdown(null);
  }, [location.pathname]);

  const navItems = [
    {
      name: 'PROFIL',
      path: '/profil',
      dropdown: [
        {
          name: 'Profil Institusi',
          path: '#',
          submenu: [
            { name: 'Sejarah dan Perkembangan', path: '/profil/sejarah' },
            { name: 'Visi dan Misi', path: '/profil/visi-misi' },
            { name: 'Status dan Peringkat', path: '/profil/status-peringkat' },
            { name: 'Kerjasama', path: '/profil/kerjasama' },
            { name: 'Fasilitas Kampus', path: '/profil/fasilitas' },
            { name: 'Lokasi Kampus', path: '/profil/lokasi' },
            { name: 'Hubungi Kami', path: '/profil/kontak' },
          ],
        },
        { name: 'Pimpinan Nat Foundation', path: '/profil/pimpinan-nat' },
        { name: 'Pimpinan Polgeta AGP', path: '/profil/pimpinan-polgeta' },
        { name: 'Senat Polgeta AGP', path: '/profil/senat' },
      ],
    },
    {
      name: 'AKADEMIK',
      path: '/akademik',
      dropdown: [
        {
          group: 'Program Studi',
          items: [
            { name: 'Geologi', path: '/akademik/geologi' },
            { name: 'Pertambangan', path: '/akademik/pertambangan' },
            { name: 'Manajemen Informatika', path: '/akademik/manajemen-informatika' },
          ],
        },
        {
          group: 'Informasi Akademik',
          items: [
            { name: 'Jadwal Akademik', path: '/akademik/jadwal' },
            { name: 'Layanan Admin', path: '/akademik/layanan-admin' },
            { name: 'SIAKAD / LMS', path: '/akademik/siakad' },
            { name: 'Tracer Studi', path: '/akademik/tracer-studi' },
          ],
        },
      ],
    },
    {
      name: 'ADMISI',
      path: '/admisi',
      alignRight: true,
      dropdown: [
        { name: 'Penerimaan Mahasiswa Baru', path: '/admisi/pmb' },
        { name: 'Lingkungan Kampus', path: '/admisi/lingkungan' },
        { name: 'Biaya Studi & eBrosur', path: '/admisi/biaya' },
        { name: 'Portal Admisi', path: '/admisi/portal' },
      ],
    },
    {
      name: 'KEMAHASISWAAN',
      path: '/kemahasiswaan',
      alignRight: true,
      dropdown: [
        { name: 'Layanan Kemahasiswaan', path: '/kemahasiswaan/layanan' },
      ],
    },
    {
      name: 'LAINNYA',
      path: '/lainnya',
      alignRight: true,
      dropdown: [
        { name: 'Perpustakaan Digital', path: '/lainnya/perpustakaan' },
        { name: 'SIAKAD / LMS', path: '/lainnya/siakad' },
        { name: 'Penelitian dan Pengabdian', path: '/lainnya/penelitian' },
        { name: 'Inkubator Bisnis', path: '/lainnya/inkubator' },
        { name: 'Tracer Studi', path: '/lainnya/tracer' },
        { name: 'Ikatan Alumni', path: '/lainnya/alumni' },
        { name: 'Program MBKM', path: '/lainnya/mbkm' },
        { name: 'Penjaminan Mutu', path: '/lainnya/penjaminan-mutu' },
      ],
    },
  ];

  const NAV_HEIGHT = 112;
  const LOGO_HEIGHT = 116;

  const theme = {
    text: scrolled ? 'rgba(15,23,42,0.85)' : 'rgba(255,255,255,0.82)',
    textHover: scrolled ? '#0f172a' : '#fff',
    bgHover: scrolled ? 'rgba(15,23,42,0.06)' : 'rgba(255,255,255,0.1)',
    ctaText: scrolled ? '#0f172a' : '#fff',
    ctaBorder: scrolled ? 'rgba(15,23,42,0.25)' : 'rgba(255,255,255,0.55)',
    ctaHoverBg: scrolled ? 'rgba(15,23,42,0.06)' : 'rgba(255,255,255,0.15)',
    ctaHoverBorder: scrolled ? '#0f172a' : '#fff',
    mobileBtn: scrolled ? '#0f172a' : '#fff',
  };

  const navLinkStyle = {
    display: 'flex', alignItems: 'center', gap: '4px',
    fontSize: '14px', fontWeight: 600, letterSpacing: '0.04em',
    background: 'none', border: 'none', cursor: 'pointer',
    padding: '6px 14px', borderRadius: '6px',
    transition: 'color 0.2s ease, background 0.2s ease',
    whiteSpace: 'nowrap',
  };

  return (
    <nav
      style={{
        position: 'fixed',
        top: 0, left: 0, right: 0,
        zIndex: 50,
        overflow: 'visible',
        backgroundColor: scrolled ? 'rgba(255, 255, 255, 0.98)' : 'transparent',
        backdropFilter: scrolled ? 'blur(14px)' : 'none',
        boxShadow: scrolled ? '0 4px 24px rgba(0,0,0,0.06)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(0,0,0,0.08)' : 'none',
        transition: 'background-color 0.3s ease, box-shadow 0.3s ease, backdrop-filter 0.3s ease',
      }}
    >
      <div className="container" style={{ overflow: 'visible' }}>

        {/* ══ MOBILE ══════════════════════════════════════════════════════ */}
        <div className="flex lg:hidden justify-between items-center" style={{ height: '84px' }}>
          <Link to="/" className="flex items-center hover:opacity-80 transition-opacity">
            <img src="/assets/logo.png" alt="Logo Polgeta AGP" style={{ height: '44px', width: 'auto', objectFit: 'contain' }} />
          </Link>
          <button
            style={{ padding: '8px', color: theme.mobileBtn, background: 'none', border: 'none', cursor: 'pointer' }}
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* ══ DESKTOP ═════════════════════════════════════════════════════ */}
        <div
          className="hidden lg:grid w-full"
          style={{
            gridTemplateColumns: '1fr auto 1fr',
            height: `${NAV_HEIGHT}px`,
            alignItems: 'center',
            overflow: 'visible',
            gap: '16px'
          }}
        >
          {/* ── Kiri ── */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '8px' }}>
            {navItems.slice(0, 3).map((item, index) => (
              <div
                key={index}
                className="relative"
                onMouseEnter={() => { setActiveDropdown(index); setActiveSubmenu(null); }}
                onMouseLeave={() => { setActiveDropdown(null); setActiveSubmenu(null); }}
              >
                <button
                  style={{
                    ...navLinkStyle,
                    color: activeDropdown === index ? theme.textHover : theme.text,
                    background: activeDropdown === index ? theme.bgHover : 'none',
                  }}
                  onMouseEnter={e => { e.currentTarget.style.color = theme.textHover; e.currentTarget.style.background = theme.bgHover; }}
                  onMouseLeave={e => { e.currentTarget.style.color = theme.text; e.currentTarget.style.background = 'none'; }}
                >
                  {item.name}
                  <ChevronDown size={12} style={{ opacity: 0.7, transition: 'transform 0.25s ease', transform: activeDropdown === index ? 'rotate(180deg)' : 'rotate(0deg)' }} />
                </button>
                <AnimatePresence>
                  {item.dropdown && activeDropdown === index && (
                    <motion.div
                      className="dd-card"
                      initial={{ opacity: 0, y: 8, scale: 0.97 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 4, scale: 0.97 }}
                      transition={{ duration: 0.15, ease: 'easeOut' }}
                      style={{ position: 'absolute', top: 'calc(100% + 8px)', zIndex: 100, left: 0 }}
                    >
                      {renderDropdownItems(item.dropdown, activeSubmenu, setActiveSubmenu, false)}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>

          {/* ── Tengah: Logo menonjol ── */}
          <Link
            to="/"
            style={{
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              padding: '0 16px',
              height: `${NAV_HEIGHT}px`,
              transition: 'opacity 0.2s ease',
            }}
            onMouseEnter={e => e.currentTarget.style.opacity = '0.8'}
            onMouseLeave={e => e.currentTarget.style.opacity = '1'}
          >
            <img
              src="/assets/logo.png"
              alt="Logo Polgeta AGP"
              style={{
                height: '100px',
                width: 'auto',
                objectFit: 'contain',
                filter: 'drop-shadow(0 4px 12px rgba(0,0,0,0.4))'
              }}
            />
          </Link>

          {/* ── Kanan ── */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-start', gap: '8px' }}>
            {navItems.slice(3).map((item, index) => {
              const realIndex = index + 3;
              return (
                <div
                  key={realIndex}
                  className="relative"
                  onMouseEnter={() => { setActiveDropdown(realIndex); setActiveSubmenu(null); }}
                  onMouseLeave={() => { setActiveDropdown(null); setActiveSubmenu(null); }}
                >
                  <button
                    style={{
                      ...navLinkStyle,
                      color: activeDropdown === realIndex ? theme.textHover : theme.text,
                      background: activeDropdown === realIndex ? theme.bgHover : 'none',
                    }}
                    onMouseEnter={e => { e.currentTarget.style.color = theme.textHover; e.currentTarget.style.background = theme.bgHover; }}
                    onMouseLeave={e => { e.currentTarget.style.color = theme.text; e.currentTarget.style.background = 'none'; }}
                  >
                    {item.name}
                    <ChevronDown size={12} style={{ opacity: 0.7, transition: 'transform 0.25s ease', transform: activeDropdown === realIndex ? 'rotate(180deg)' : 'rotate(0deg)' }} />
                  </button>
                  <AnimatePresence>
                    {item.dropdown && activeDropdown === realIndex && (
                      <motion.div
                        className="dd-card"
                        initial={{ opacity: 0, y: 8, scale: 0.97 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 4, scale: 0.97 }}
                        transition={{ duration: 0.15, ease: 'easeOut' }}
                        style={{ position: 'absolute', top: 'calc(100% + 8px)', zIndex: 100, right: 0 }}
                      >
                        {renderDropdownItems(item.dropdown, activeSubmenu, setActiveSubmenu, true)}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}

            {/* CTA */}
            <Link
              to="/admisi/pmb"
              style={{
                display: 'inline-flex', alignItems: 'center',
                marginLeft: '10px',
                padding: '8px 20px',
                borderRadius: '8px',
                border: `1.5px solid ${theme.ctaBorder}`,
                background: 'transparent',
                color: theme.ctaText,
                fontSize: '12px', fontWeight: 700,
                letterSpacing: '0.08em',
                textDecoration: 'none',
                textTransform: 'uppercase',
                transition: 'background 0.2s ease, border-color 0.2s ease, transform 0.2s ease, color 0.2s ease',
                whiteSpace: 'nowrap',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.background = theme.ctaHoverBg;
                e.currentTarget.style.borderColor = theme.ctaHoverBorder;
                e.currentTarget.style.transform = 'translateY(-1px)';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.background = 'transparent';
                e.currentTarget.style.borderColor = theme.ctaBorder;
                e.currentTarget.style.transform = 'translateY(0)';
              }}
            >
              DAFTAR
            </Link>
          </div>
        </div>
      </div>

      {/* ══ MOBILE MENU ════════════════════════════════════════════════════ */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            style={{ background: 'rgba(10,20,40,0.98)', borderTop: '1px solid rgba(255,255,255,0.08)', overflow: 'hidden' }}
            className="lg:hidden"
          >
            <div className="flex flex-col p-4 max-h-[80vh] overflow-y-auto no-scrollbar">
              {navItems.map((item, index) => (
                <div key={index} style={{ borderBottom: '1px solid rgba(255,255,255,0.07)' }} className="last:border-0">
                  <div style={{ padding: '14px 16px', fontSize: '12px', fontWeight: 700, letterSpacing: '0.08em', color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase' }}>
                    {item.name}
                  </div>
                  <div className="flex flex-col pb-2">
                    {item.dropdown?.map((dropItem, di) => {
                      if (dropItem.group) {
                        return (
                          <div key={di}>
                            <div style={{ padding: '6px 24px', fontSize: '11px', fontWeight: 700, letterSpacing: '0.07em', color: 'rgba(255,255,255,0.35)', textTransform: 'uppercase' }}>
                              {dropItem.group}
                            </div>
                            {dropItem.items.map((sub, si) => (
                              <NavLink key={si} to={sub.path} style={{ display: 'block', padding: '10px 32px', fontSize: '14px', color: 'rgba(255,255,255,0.7)', textDecoration: 'none', transition: 'color 0.2s' }}>
                                {sub.name}
                              </NavLink>
                            ))}
                          </div>
                        );
                      }
                      if (dropItem.submenu) {
                        return (
                          <div key={di}>
                            <div style={{ padding: '10px 24px', fontSize: '14px', fontWeight: 600, color: 'rgba(255,255,255,0.6)' }}>{dropItem.name}</div>
                            {dropItem.submenu.map((sub, si) => (
                              <NavLink key={si} to={sub.path} style={{ display: 'block', padding: '8px 40px', fontSize: '14px', color: 'rgba(255,255,255,0.6)', textDecoration: 'none' }}>
                                {sub.name}
                              </NavLink>
                            ))}
                          </div>
                        );
                      }
                      return (
                        <NavLink key={di} to={dropItem.path} style={{ display: 'block', padding: '10px 24px', fontSize: '14px', color: 'rgba(255,255,255,0.7)', textDecoration: 'none' }}>
                          {dropItem.name}
                        </NavLink>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
