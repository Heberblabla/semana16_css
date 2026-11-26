(() => {
  const initialCards = [
    {
      id: 'c1',
      title: 'Metáfora de Capas',
      category: 'Fundamentos',
      icon: 'layers',
      art: '../img/art-layers.jpg',
      artPos: '25% 40%',
      text: 'Las superficies tienen grosor digital, se apilan por jerarquía y proyectan sombras acordes a su nivel de elevación.',
      detail: 'En Material Design, la profundidad comunica qué elemento está por encima (por ejemplo un FAB o un diálogo modal) y qué acciones están disponibles.',
      favorite: false
    },
    {
      id: 'c2',
      title: 'Roles de Color',
      category: 'Fundamentos',
      icon: 'palette',
      art: '../img/bg-menu.jpg',
      artPos: '50% 40%',
      text: 'Organiza el tema en primary, secondary, surface, outline y sus pares on-* para asegurar contraste legible.',
      detail: 'Separar los colores por función semántica en variables CSS permite adaptar la interfaz completa desde :root sin duplicar selectores.',
      favorite: true
    },
    {
      id: 'c3',
      title: 'Escala Tipográfica Roboto',
      category: 'Fundamentos',
      icon: 'text_fields',
      art: '../img/art-contact.jpg',
      artPos: '50% 55%',
      text: 'Jerarquiza la lectura con niveles display, headline, title, body y label usando pesos 400, 500 y 700.',
      detail: 'Una escala coherente guía la vista del usuario desde el título principal hasta los metadatos y etiquetas de botones.',
      favorite: false
    },
    {
      id: 'c4',
      title: 'Jerarquía de Botones',
      category: 'Componentes',
      icon: 'smart_button',
      art: '../img/art-material-3d.svg',
      artPos: '40% 50%',
      text: 'Distingue el énfasis visual entre botones filled, tonal, elevated, outlined y text según la importancia de la acción.',
      detail: 'Un solo botón filled suele representar la acción primaria de la pantalla, mientras outlined y text acompañan acciones secundarias.',
      favorite: false
    },
    {
      id: 'c5',
      title: 'Botón de Acción Flotante',
      category: 'Componentes',
      icon: 'add_box',
      art: '../img/art-layers.jpg',
      artPos: '75% 60%',
      text: 'El FAB destaca la acción principal de la pantalla con esquinas redondeadas de 16 px y elevación nivel 3.',
      detail: 'En Material 3 el FAB adopta forma squircle (border-radius: 16px) y permanece accesible en position: fixed.',
      favorite: true
    },
    {
      id: 'c6',
      title: 'Campos con Etiqueta Flotante',
      category: 'Componentes',
      icon: 'edit_note',
      art: '../img/art-contact.jpg',
      artPos: '30% 45%',
      text: 'Transiciones breves elevan la etiqueta al enfocar o escribir, manteniendo el contexto sin ocupar espacio extra.',
      detail: 'Se implementa con CSS puro mediante :focus + label y :not(:placeholder-shown) + label o directamente con <md-outlined-text-field>.',
      favorite: false
    }
  ];

  let cards = [...initialCards];
  let activeFilter = 'Todas';

  const grid = document.getElementById('cards-grid');
  const countBadge = document.getElementById('cards-count');
  const filterChips = Array.from(document.querySelectorAll('.chip[data-filter]'));
  const fabBtn = document.getElementById('fab-add');
  const addDialog = document.getElementById('dialog-add');
  const addForm = document.getElementById('form-add-card');
  const detailDialog = document.getElementById('dialog-detail');
  const detailTitle = document.getElementById('detail-title');
  const detailText = document.getElementById('detail-text');
  const snackbar = document.getElementById('snackbar');
  let snackTimer;

  function showToast(msg) {
    snackbar.textContent = msg;
    snackbar.classList.add('visible');
    clearTimeout(snackTimer);
    snackTimer = setTimeout(() => snackbar.classList.remove('visible'), 2400);
  }

  function renderCards() {
    const filtered = cards.filter((card) => {
      if (activeFilter === 'Todas') return true;
      if (activeFilter === 'Favoritos') return card.favorite;
      return card.category === activeFilter;
    });

    if (countBadge) {
      countBadge.textContent = `${filtered.length} tarjetas`;
    }

    grid.innerHTML = '';

    filtered.forEach((card) => {
      const article = document.createElement('article');
      article.className = 'card';
      const bannerArt = card.art || '../img/art-material-3d.svg';
      const bannerPos = card.artPos || 'center';
      article.innerHTML = `
        <div class="card__banner" style="--card-art: url('${bannerArt}'); --card-pos: ${bannerPos};">
          <div class="card__icon-box" aria-hidden="true">
            <span class="material-symbols-outlined">${card.icon}</span>
          </div>
          <span class="card__cat">${card.category}</span>
        </div>
        <div class="card__body">
          <h3 class="card__title"></h3>
          <p class="card__text"></p>
          <div class="card__actions">
            <button type="button" class="btn btn--tonal" data-action="detail">
              Ver detalle
            </button>
            <button
              type="button"
              class="icon-btn"
              data-action="fav"
              aria-label="${card.favorite ? 'Quitar de favoritos' : 'Guardar en favoritos'}"
              aria-pressed="${card.favorite}"
              title="Favorito"
            >
              <span class="material-symbols-outlined" aria-hidden="true">favorite</span>
            </button>
          </div>
        </div>
      `;

      article.querySelector('.card__title').textContent = card.title;
      article.querySelector('.card__text').textContent = card.text;

      article.querySelector('[data-action="detail"]').addEventListener('click', () => {
        detailTitle.textContent = card.title;
        detailText.textContent = card.detail || card.text;
        detailDialog.showModal();
      });

      article.querySelector('[data-action="fav"]').addEventListener('click', () => {
        card.favorite = !card.favorite;
        renderCards();
        showToast(
          card.favorite
            ? `"${card.title}" añadido a favoritos`
            : `"${card.title}" quitado de favoritos`
        );
      });

      grid.appendChild(article);
    });
  }

  filterChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      activeFilter = chip.dataset.filter || 'Todas';
      filterChips.forEach((c) => c.setAttribute('aria-pressed', String(c === chip)));
      renderCards();
    });
  });

  fabBtn.addEventListener('click', () => {
    addForm.reset();
    addDialog.showModal();
  });

  document.getElementById('cancel-add').addEventListener('click', () => {
    addDialog.close();
  });

  document.getElementById('close-detail').addEventListener('click', () => {
    detailDialog.close();
  });

  addForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const title = document.getElementById('new-title').value.trim();
    const category = document.getElementById('new-category').value;
    const text = document.getElementById('new-text').value.trim();
    if (!title || !text) return;

    cards.unshift({
      id: `c-${Date.now()}`,
      title,
      category,
      icon: category === 'Fundamentos' ? 'auto_awesome' : 'widgets',
      text,
      detail: `${text} (Tarjeta agregada dinámicamente desde el FAB Material Design).`,
      favorite: false
    });

    addDialog.close();
    activeFilter = 'Todas';
    filterChips.forEach((c) => c.setAttribute('aria-pressed', String(c.dataset.filter === 'Todas')));
    renderCards();
    showToast(`Tarjeta "${title}" agregada`);
  });

  renderCards();
})();
