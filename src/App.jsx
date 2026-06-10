import React, { useEffect, useState } from 'react';
import Home from './pages/Home';
import { ThemeContext } from './components/ThemeContext';
import AOS from 'aos';

function App() {
  const [theme, setTheme] = useState('dark');

  useEffect(() => {
    AOS.init({ duration: 800, once: true, anchorPlacement: 'top-bottom' });
    const storedTheme = window.localStorage.getItem('portfolio-theme');
    if (storedTheme) setTheme(storedTheme);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    window.localStorage.setItem('portfolio-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      <div className="app-shell">
        <Home />
      </div>
    </ThemeContext.Provider>
  );
}

export default App;
