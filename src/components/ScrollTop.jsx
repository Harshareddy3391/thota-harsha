import React, { useState, useEffect } from 'react';

function ScrollTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 300);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleClick = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  if (!visible) return null;

  return (
    <button
      className="btn btn-primary btn-sm scroll-top"
      onClick={handleClick}
      aria-label="Scroll to top"
      style={{ position: 'fixed', right: 20, bottom: 20 }}
    >
      ↑
    </button>
  );
}

export default ScrollTop;
