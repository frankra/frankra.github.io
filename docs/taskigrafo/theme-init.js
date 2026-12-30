try {
  if (localStorage.getItem('taskgraph-theme') === 'dark') {
    document.documentElement.classList.add('dark');
  }
} catch {}
