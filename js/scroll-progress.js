(function () {
    "use strict";

    function init() {
        if (document.getElementById("hx-scroll-progress")) {
            return;
        }

        const button = document.createElement("button");

        button.id = "hx-scroll-progress";
        button.type = "button";
        button.setAttribute("aria-label", "Back to top");
        button.title = "Back to top";
        button.tabIndex = -1;

        button.innerHTML = `
            <svg viewBox="0 0 60 60" aria-hidden="true">
                <circle class="hx-progress-track"
                    cx="30" cy="30" r="26"></circle>
                <circle class="hx-progress-ring"
                    cx="30" cy="30" r="26"
                    pathLength="100"></circle>
                <path class="hx-progress-arrow"
                    d="M30 40V20 M21 29L30 20L39 29"></path>
            </svg>
        `;

        document.body.appendChild(button);

        const ring = button.querySelector(".hx-progress-ring");
        const nav = document.querySelector(".hx-header .nav-links");

        const reducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        );

        let scheduled = false;

        function update() {
            scheduled = false;

            const root = document.scrollingElement ||
                document.documentElement;

            const maxScroll = Math.max(
                0,
                root.scrollHeight - root.clientHeight
            );

            const scrollTop = Math.max(0, root.scrollTop);

            const progress = maxScroll > 0
                ? Math.min(100, scrollTop / maxScroll * 100)
                : 0;

            ring.style.strokeDashoffset = String(100 - progress);

            const menuOpen = nav &&
                window.innerWidth <= 900 &&
                nav.classList.contains("active");

            const loading = document.documentElement
                .classList.contains("hx-loading");

            const lightboxOpen = !!document.querySelector(
                ".lightbox.open"
            );

            const visible = maxScroll > 0 &&
                scrollTop > 120 &&
                !menuOpen &&
                !loading &&
                !lightboxOpen;

            button.classList.toggle("is-visible", visible);
            button.tabIndex = visible ? 0 : -1;

            button.title =
                Math.round(progress) + "% scrolled - Back to top";

            button.setAttribute(
                "aria-label",
                "Back to top, " +
                Math.round(progress) + "% scrolled"
            );


        }

        function schedule() {
            if (!scheduled) {
                scheduled = true;
                requestAnimationFrame(update);
            }
        }

        button.addEventListener("click", function () {
            window.scrollTo({
                top: 0,
                behavior: reducedMotion.matches ? "auto" : "smooth"
            });
        });

        window.addEventListener("scroll", schedule, {
            passive: true
        });

        window.addEventListener("resize", schedule, {
            passive: true
        });

        window.addEventListener("load", schedule);
        window.addEventListener("pageshow", schedule);

        if (nav) {
            new MutationObserver(schedule).observe(nav, {
                attributes: true,
                attributeFilter: ["class"]
            });
        }

        new MutationObserver(schedule).observe(
            document.documentElement,
            {
                attributes: true,
                attributeFilter: ["class"]
            }
        );

        const lightbox = document.querySelector(".lightbox");

        if (lightbox) {
            new MutationObserver(schedule).observe(lightbox, {
                attributes: true,
                attributeFilter: ["class"]
            });
        }

        if ("ResizeObserver" in window) {
            const observer = new ResizeObserver(schedule);
            observer.observe(document.body);
        }

        if (document.fonts && document.fonts.ready) {
            document.fonts.ready.then(schedule);
        }

        schedule();
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", init, {
            once: true
        });
    } else {
        init();
    }
})();