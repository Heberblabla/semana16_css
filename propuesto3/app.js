(() => {
  const root = document.documentElement;
  const switchBtn = document.getElementById('theme-switch');
  const switchText = document.getElementById('theme-label');
  const fabBtn = document.getElementById('fab-toggle');

  function setTheme(theme) {
    const isDark = theme === 'dark';
    root.setAttribute('data-theme', theme);
    switchBtn.setAttribute('aria-checked', String(isDark));
    switchText.textContent = isDark ? 'Tema Oscuro' : 'Tema Claro';
    localStorage.setItem('md3-propuesto3-theme', theme);
  }

  const initial = localStorage.getItem('md3-propuesto3-theme') || 'light';
  setTheme(initial);

  function toggleTheme() {
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    setTheme(next);
  }

  switchBtn.addEventListener('click', toggleTheme);
  fabBtn.addEventListener('click', toggleTheme);

  /* Cálculo real de luminancia relativa y ratio de contraste WCAG 2.1 */
  function hexToRgb(hex) {
    const clean = hex.replace('#', '');
    return [
      parseInt(clean.slice(0, 2), 16) / 255,
      parseInt(clean.slice(2, 4), 16) / 255,
      parseInt(clean.slice(4, 6), 16) / 255
    ];
  }

  function linearize(c) {
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  }

  function luminance(hex) {
    const [r, g, b] = hexToRgb(hex).map(linearize);
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  }

  function contrastRatio(fgHex, bgHex) {
    const l1 = luminance(fgHex);
    const l2 = luminance(bgHex);
    const brighter = Math.max(l1, l2);
    const darker = Math.min(l1, l2);
    return (brighter + 0.05) / (darker + 0.05);
  }

  const contrastPairs = [
    {
      label: 'Texto principal sobre tarjeta (--md-on-surface / --md-surface-card)',
      lightFg: '#1D1B20',
      lightBg: '#FFFFFF',
      darkFg: '#E6E0E9',
      darkBg: '#2B2930'
    },
    {
      label: 'Texto secundario sobre contenedor (--md-on-surface-variant / --md-surface-container)',
      lightFg: '#49454F',
      lightBg: '#F3EDF7',
      darkFg: '#CAC4D0',
      darkBg: '#211F26'
    },
    {
      label: 'Botón relleno (--md-on-primary / --md-primary)',
      lightFg: '#FFFFFF',
      lightBg: '#6750A4',
      darkFg: '#381E72',
      darkBg: '#D0BCFF'
    },
    {
      label: 'Contenedor primario (--md-on-primary-container / --md-primary-container)',
      lightFg: '#21005D',
      lightBg: '#EADDFF',
      darkFg: '#EADDFF',
      darkBg: '#4F378B'
    }
  ];

  const contrastBody = document.getElementById('wcag-tbody');

  function formatBadge(ratio) {
    const level = ratio >= 7 ? 'AAA' : ratio >= 4.5 ? 'AA' : 'Bajo';
    const cls = ratio >= 7 ? 'wcag-aaa' : 'wcag-aa';
    return `<span class="wcag-badge ${cls}">${ratio.toFixed(2)} : 1 (${level})</span>`;
  }

  contrastPairs.forEach((pair) => {
    const lightRatio = contrastRatio(pair.lightFg, pair.lightBg);
    const darkRatio = contrastRatio(pair.darkFg, pair.darkBg);
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${pair.label}</td>
      <td><code>${pair.lightFg}</code> / <code>${pair.lightBg}</code></td>
      <td>${formatBadge(lightRatio)}</td>
      <td><code>${pair.darkFg}</code> / <code>${pair.darkBg}</code></td>
      <td>${formatBadge(darkRatio)}</td>
    `;
    contrastBody.appendChild(tr);
  });
})();
