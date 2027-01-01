try {
  if (localStorage.getItem('yafa-theme') === 'dark') {
    document.documentElement.classList.add('dark');
  }
} catch {}
