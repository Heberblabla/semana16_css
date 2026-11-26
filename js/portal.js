(() => {
  const buttons = document.querySelectorAll('.menu-btn');

  buttons.forEach((btn) => {
    btn.addEventListener('pointermove', (e) => {
      const rect = btn.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      btn.style.setProperty('--mx', `${x.toFixed(1)}%`);
      btn.style.setProperty('--my', `${y.toFixed(1)}%`);
    });
  });
})();
