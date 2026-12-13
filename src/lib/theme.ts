/** Applies the stored (or system) theme before first paint. */
export const themeInitScript = `
(function() {
  try {
    var stored = localStorage.getItem('asgc-theme');
    var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (stored === 'dark' || (!stored && prefersDark)) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  } catch (e) {}
})();
`;
