/* =========================================================
   SOL DE DENDÊ — INTERAÇÕES DO SITE
   JavaScript puro, sem bibliotecas ou frameworks.
   ========================================================= */

// 1. MENU MOBILE: abre e fecha a navegação.
const menuToggle = document.querySelector('.menu-toggle');
const primaryNavigation = document.querySelector('#navegacao-principal');

if (menuToggle && primaryNavigation) {
    menuToggle.addEventListener('click', () => {
        const menuIsOpen = menuToggle.getAttribute('aria-expanded') === 'true';

        menuToggle.setAttribute('aria-expanded', String(!menuIsOpen));
        menuToggle.setAttribute(
            'aria-label',
            menuIsOpen ? 'Abrir menu de navegação' : 'Fechar menu de navegação'
        );
        primaryNavigation.classList.toggle('is-open', !menuIsOpen);
    });

    // Fecha o menu após escolher uma seção.
    primaryNavigation.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => {
            menuToggle.setAttribute('aria-expanded', 'false');
            menuToggle.setAttribute('aria-label', 'Abrir menu de navegação');
            primaryNavigation.classList.remove('is-open');
        });
    });

    // Fecha o menu com a tecla Escape.
    document.addEventListener('keydown', (event) => {
        const menuIsOpen = menuToggle.getAttribute('aria-expanded') === 'true';

        if (event.key === 'Escape' && menuIsOpen) {
            menuToggle.setAttribute('aria-expanded', 'false');
            menuToggle.setAttribute('aria-label', 'Abrir menu de navegação');
            primaryNavigation.classList.remove('is-open');
            menuToggle.focus();
        }
    });
}

// 2. FILTRO DO CARDÁPIO: mostra apenas a categoria escolhida.
const filterButtons = document.querySelectorAll('.filter-button');
const menuCards = document.querySelectorAll('.menu-card');

filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
        const selectedCategory = button.dataset.filter;

        // Atualiza o botão selecionado e seu estado acessível.
        filterButtons.forEach((filterButton) => {
            const isSelected = filterButton === button;
            filterButton.classList.toggle('is-active', isSelected);
            filterButton.setAttribute('aria-pressed', String(isSelected));
        });

        // A categoria "todos" mantém todos os pratos visíveis.
        menuCards.forEach((card) => {
            const cardCategory = card.dataset.category;
            const shouldShow = selectedCategory === 'todos' || cardCategory === selectedCategory;
            card.hidden = !shouldShow;
        });
    });
});

// 3. ANO DO RODAPÉ: mantém o ano atualizado automaticamente.
const currentYear = document.querySelector('#current-year');

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}
