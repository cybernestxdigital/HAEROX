(function () {
    const header = document.querySelector('.hx-header');
    if (!header) return;

    const services = header.querySelector('.hx-services');
    const label = header.querySelector('.hx-service-label');
    const toggle = header.querySelector('.hx-service-toggle');
    const menu = header.querySelector('.hx-mega');
    const categories = [...header.querySelectorAll('.hx-category')];
    const panels = [...header.querySelectorAll('.hx-panel')];
    const nav = header.querySelector('.nav-links');
    const mobile = header.querySelector('.mobile-menu-btn');

    const desktop = window.matchMedia('(min-width: 901px)');
    const hover = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    let opened = false;
    let selected = -1;
    let closeTimer;
    let hoverTimer;
    let frame;

    const mobileBrand = document.createElement('div');
    mobileBrand.className = 'hx-mobile-brand';

    const logo = header.querySelector('.logo img');

    if (logo) {
        mobileBrand.appendChild(logo.cloneNode(true));
    }

    nav.prepend(mobileBrand);

    function addNumber(element, number) {
        const span = document.createElement('span');
        span.className = 'hx-mobile-number';
        span.setAttribute('aria-hidden', 'true');
        span.textContent = String(number).padStart(2, '0');
        element.prepend(span);
    }

    function addArrow(element) {
        const span = document.createElement('span');
        span.className = 'hx-mobile-arrow';
        span.setAttribute('aria-hidden', 'true');
        span.textContent = '\u2197';
        element.appendChild(span);
    }

    let number = 0;

    [...nav.children].forEach(element => {
        if (element === services) {
            addNumber(label, ++number);
        } else if (element.matches('a:not(.nav-cta)')) {
            addNumber(element, ++number);
            addArrow(element);
        } else if (element.matches('a.nav-cta')) {
            addArrow(element);
        }
    });

    const mobilePanels = panels.map((panel, index) => {
        const copy = panel.cloneNode(true);
        copy.className = 'hx-mobile-panel';
        copy.id = 'hx-mobile-panel-' + index;
        copy.hidden = true;
        categories[index].after(copy);
        return copy;
    });

    function select(index) {
        selected = index;

        categories.forEach((button, i) => {
            const active = i === index;

            button.classList.toggle('is-selected', active);
            button.setAttribute('aria-expanded', String(active));
            button.setAttribute(
                'aria-controls',
                desktop.matches
                    ? 'hx-panel-' + i
                    : 'hx-mobile-panel-' + i
            );
        });

        panels.forEach((panel, i) => {
            panel.hidden = !desktop.matches || i !== index;
        });

        mobilePanels.forEach((panel, i) => {
            panel.hidden = desktop.matches || i !== index;
        });
    }

    function syncExpanded(value) {
        label.setAttribute('aria-expanded', String(value));
        toggle.setAttribute('aria-expanded', String(value));
    }

    function open() {
        clearTimeout(closeTimer);
        clearTimeout(hoverTimer);
        cancelAnimationFrame(frame);

        select(desktop.matches ? 0 : -1);

        opened = true;
        menu.hidden = false;
        menu.inert = false;
        syncExpanded(true);

        menu.classList.add('is-open');

        frame = requestAnimationFrame(() => {
            if (opened) menu.classList.add('is-open');
        });
    }

    function close(immediate = false) {
        clearTimeout(closeTimer);
        clearTimeout(hoverTimer);
        cancelAnimationFrame(frame);

        opened = false;
        menu.classList.remove('is-open');
        menu.inert = true;
        syncExpanded(false);

        if (immediate || reducedMotion.matches) {
            menu.hidden = true;
        } else {
            closeTimer = setTimeout(() => {
                if (!opened) menu.hidden = true;
            }, 230);
        }
    }

    function toggleMenu(event) {
        event.preventDefault();
        opened ? close() : open();
    }

    function closeMobile() {
        if (!nav.classList.contains('active')) return;

        nav.classList.remove('active');
        mobile.classList.remove('active');
        mobile.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
    }

    select(desktop.matches ? 0 : -1);
    close(true);

    label.addEventListener('click', event => {
        if (desktop.matches) {
            event.preventDefault();
            window.location.assign('services.html');
        } else toggleMenu(event);
    });
    services.addEventListener('pointerenter', () => {
        clearTimeout(hoverTimer);
        if (desktop.matches && hover.matches && !opened) open();
    });
    services.addEventListener('pointerleave', () => {
        if (desktop.matches && hover.matches && opened) {
            clearTimeout(hoverTimer);
            hoverTimer = setTimeout(() => {
                if (!services.matches(':hover') && !menu.matches(':hover')) close();
            }, 350);
        }
    });
    menu.addEventListener('pointerenter', () => clearTimeout(hoverTimer));
    toggle.addEventListener('click', toggleMenu);
    label.addEventListener('keydown', event => {
        if (desktop.matches && event.key === 'ArrowDown') {
            event.preventDefault();
            if (!opened) open();
            categories[0].focus();
        }
    });

    categories.forEach((button, index) => {
        button.addEventListener('pointerenter', () => {
            if (desktop.matches && hover.matches) {
                select(index);
            }
        });

        button.addEventListener('click', () => {
            if (desktop.matches) {
                select(index);
            } else {
                select(selected === index ? -1 : index);
            }
        });
    });

    document.addEventListener('click', event => {
        if (opened && !services.contains(event.target)) {
            close();
        }
    });

    document.addEventListener('keydown', event => {
        if (event.key !== 'Escape') return;

        if (opened) {
            close();
            label.focus();
        } else if (nav.classList.contains('active')) {
            closeMobile();
            mobile.focus();
        }
    });

    services.addEventListener('focusout', event => {
        if (opened && event.relatedTarget &&
            !services.contains(event.relatedTarget)) {
            close();
        }
    });

    nav.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            close(true);
            closeMobile();
        });
    });

    mobile.setAttribute('aria-expanded', 'false');

    mobile.addEventListener('click', () => {
        requestAnimationFrame(() => {
            const active = nav.classList.contains('active');

            mobile.setAttribute('aria-expanded', String(active));

            if (!active) close(true);
        });
    });

    desktop.addEventListener('change', () => {
        close(true);
        closeMobile();
        select(desktop.matches ? 0 : -1);
    });
})();