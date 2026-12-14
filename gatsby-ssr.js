import React from 'react';

// Set the theme before first paint (no light flash in dark mode):
// saved choice (ThemeToggle) wins, else the system setting.
const THEME_SCRIPT = `(function(){try{var t=localStorage.getItem('theme');if(t!=='dark'&&t!=='light'){t=window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}document.documentElement.setAttribute('data-theme',t)}catch(e){document.documentElement.setAttribute('data-theme','light')}})();`;

// (no data-theme in the SSR html: :root defaults to light, and Gatsby would
// reset a server-set value on hydration)
export const onRenderBody = ({ setHeadComponents }) => {
  setHeadComponents([
    <script key="theme" dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />,
  ]);
};
