import React, { useEffect, useState } from 'react';

import Icon from './Icon';

// Light/dark switch. The initial theme (saved choice, else the system
// setting) is set before first paint by the inline script in gatsby-ssr.js.
const ThemeToggle = () => {
  const [theme, setTheme] = useState(null); // unknown until mounted

  useEffect(() => {
    setTheme(document.documentElement.getAttribute('data-theme') || 'light');
  }, []);

  const toggle = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    try {
      localStorage.setItem('theme', next);
    } catch (e) {
      /* private mode: choice just isn't remembered */
    }
    setTheme(next);
  };

  const dark = theme === 'dark';
  return (
    <button
      type="button"
      className={`theme-toggle${theme ? '' : ' theme-toggle--pending'}`}
      onClick={toggle}
      aria-pressed={dark}
      aria-label="Dark mode"
    >
      <Icon name={dark ? 'sun' : 'moon'} />
      <span>{dark ? 'Light' : 'Dark'}</span>
    </button>
  );
};

export default ThemeToggle;
