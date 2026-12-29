(function () {
    const header = document.querySelector('.hx-header');
    if (!header) return;

    const services = header.querySelector('.hx-services');
    const trigger = header.querySelector('.hx-service-trigger');
    const toggle = header.querySelector('.hx-service-toggle');
    const menu = header.querySelector('.hx-mega');
    const categories = [...header.querySelectorAll('.hx-category')];
    const panels = [...header.querySelectorAll('.hx-panel')];
    const nav = header.querySelector('.nav-links');
    const mobile = header.querySelector('.mobile-menu-btn');
    const desktop = window.matchMedia('(min-width: 901px)');
    const hover = window.matchMedia('(hover: hover) and (pointer: fine)');

    let timer;

    function select(index) {
        categories.forEach((button, i) => {
            button.classList.toggle('is-selected', i === index);
            button.setAttribute('aria-expanded', String(i === index));
        });

        panels.forEach((panel, i) => {
            panel.hidden = i !== index;
        });
    }

    function open() {
        clearTimeout(timer);
        menu.hidden = false;
        toggle.setAttribute('aria-expanded', 'true');
    }

    function close() {
        clearTimeout(timer);
        menu.hidden = true;
        toggle.setAttribute('aria-expanded', 'false');
    }

    function closeMobile() {
        if (!nav.classList.contains('active')) return;

        nav.classList.remove('active');
        mobile.classList.remove('active');
        mobile.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
    }

    select(0);

    trigger.addEventListener('pointerenter', () => {
        if (desktop.matches && hover.matches) open();
    });

    services.addEventListener('pointerenter', () => {
        clearTimeout(timer);
    });

    menu.addEventListener('pointerenter', () => {
        clearTimeout(timer);
    });

    services.addEventListener('pointerleave', () => {
        if (desktop.matches && hover.matches) {
            timer = setTimeout(close, 220);
        }
    });

    toggle.addEventListener('click', () => {
        menu.hidden ? open() : close();
    });

    categories.forEach((button, index) => {

        button.addEventListener('pointerenter', () => {
            if (desktop.matches && hover.matches) {
                select(index);
            }
        });

        button.addEventListener('click', () => {
            select(index);
        });
    });

    document.addEventListener('click', event => {
        if (!services.contains(event.target)) close();
    });

    document.addEventListener('keydown', event => {
        if (event.key !== 'Escape') return;

        if (!menu.hidden) {
            close();
            toggle.focus();
        } else if (nav.classList.contains('active')) {
            closeMobile();
            mobile.focus();
        }
    });

    services.addEventListener('focusout', event => {
        if (!menu.hidden && event.relatedTarget &&
            !services.contains(event.relatedTarget)) {
            close();
        }
    });

    nav.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            close();
            closeMobile();
        });
    });

    mobile.setAttribute('aria-expanded', 'false');

    mobile.addEventListener('click', () => {
        requestAnimationFrame(() => {
            mobile.setAttribute(
                'aria-expanded',
                String(nav.classList.contains('active'))
            );

            if (!nav.classList.contains('active')) close();
        });
    });

    desktop.addEventListener('change', () => {
        close();
        closeMobile();
    });
})();