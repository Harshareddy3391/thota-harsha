import React, { useContext, useEffect, useState } from 'react';
import { ThemeContext } from './ThemeContext';
import { FaMoon, FaSun, FaBars, FaTimes } from 'react-icons/fa';

const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'certificates', label: 'Certificates' },
  { id: 'timeline', label: 'Timeline' },
  { id: 'contact', label: 'Contact' }
];

function Navbar() {
  const { theme, toggleTheme } = useContext(ThemeContext);
  const [active, setActive] = useState('home');
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const sections = navItems.map((item) => document.getElementById(item.id));
      const current = sections.find((section) => {
        if (!section) return false;
        const top = section.getBoundingClientRect().top;
        return top >= -100 && top < window.innerHeight / 2;
      });
      setActive(current?.id || 'home');
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNav = (id) => {
    const section = document.getElementById(id);
    section?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setOpen(false);
  };

  return (
    <header className="sticky-top shadow-sm bg-dark bg-glass">
      <nav className="navbar navbar-expand-lg navbar-dark px-4 py-3">
        <a className="navbar-brand fw-bold" href="#home">Portfolio</a>
        <button className="navbar-toggler border-0" type="button" onClick={() => setOpen((prev) => !prev)}>
          {open ? <FaTimes size={20} /> : <FaBars size={20} />}
        </button>
        <div className={`collapse navbar-collapse ${open ? 'show' : ''}`}>
          <ul className="navbar-nav ms-auto align-items-center">
            {navItems.map((item) => (
              <li className="nav-item" key={item.id}>
                <button
                  type="button"
                  className={`nav-link btn btn-link text-decoration-none ${active === item.id ? 'active' : ''}`}
                  onClick={() => handleNav(item.id)}
                >
                  {item.label}
                </button>
              </li>
            ))}
            <li className="nav-item ms-3">
              <button className="theme-switch btn btn-outline-light btn-sm" onClick={toggleTheme} aria-label="Toggle theme">
                {theme === 'dark' ? <FaSun /> : <FaMoon />}
              </button>
            </li>
          </ul>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
