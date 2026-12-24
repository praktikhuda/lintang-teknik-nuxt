export const useTheme = () => {
  const currentTheme = useState('theme', () => 'system');

  const applyTheme = (theme) => {
    if (!process.client) return;
    if (theme === 'system') {
      const isSystemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      document.documentElement.setAttribute('data-theme', isSystemDark ? 'night' : 'light');
    } else {
      document.documentElement.setAttribute('data-theme', theme);
    }
  };

  const setTheme = (theme) => {
    currentTheme.value = theme;
    if (process.client) {
      localStorage.setItem('theme', theme);
      applyTheme(theme);
    }
  };

  const initTheme = () => {
    if (!process.client) return;
    const savedTheme = localStorage.getItem('theme') || 'system';
    currentTheme.value = savedTheme;
    applyTheme(savedTheme);

    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
      if (currentTheme.value === 'system') {
        document.documentElement.setAttribute('data-theme', e.matches ? 'night' : 'light');
      }
    });
  };

  return {
    currentTheme,
    setTheme,
    applyTheme,
    initTheme,
  };
};
