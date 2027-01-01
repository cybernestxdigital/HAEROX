/* HAEROX V4.0 - Lightweight repeatable animations */
(function () {
    "use strict";

    function init() {
        if (!document.body.hasAttribute("data-hx-page")) {
            return;
        }

        if (!("IntersectionObserver" in window)) {
            return;
        }

        if (window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches) {
            return;
        }

        var selectors = [
            "section .section-title",
            "section .body-large",
            ".service-item",
            ".service-detail-text",
            ".portfolio-item",
            ".team-member",
            ".blog-card",
            ".journal-card",
            ".approach-row",
            ".hx-sp-step",
            ".hx-sp-benefit",
            ".testimonial-card",
            ".stat-item",
            ".about-showcase-inner",
            ".culture-img",
            ".service-detail-img",
            ".cta-section h2",
            ".cta-section p",
            ".deliverables li",
            ".article-content h2",
            ".blog-content h2",
            ".journal-article h2"
        ].join(",");

        var observer = new IntersectionObserver(
            function(entries) {
                entries.forEach(function(entry) {
                    var el = entry.target;

                    if (entry.isIntersecting) {
                        if (el.classList.contains(
                            "hx36-visible"
                        )) return;

                        el.classList.toggle(
                            "hx36-from-top",
                            entry.boundingClientRect.top < 0
                        );

                        el.classList.add("hx36-visible");
                    } else {
                        el.classList.remove("hx36-visible");
                    }
                });
            },
            {
                threshold: 0,
                rootMargin: "0px"
            }
        );

        document.querySelectorAll(selectors)
            .forEach(function(el) {
                if (el.closest(
                    ".hero,.about-hero,header,footer," +
                    "form,dialog,#hx-preloader"
                )) return;

                if (el.parentElement &&
                    el.parentElement.closest(
                        ".hx36-reveal"
                    )) return;

                el.classList.add("hx36-reveal");
                observer.observe(el);
            });
    }

    if (document.readyState === "loading") {
        document.addEventListener(
            "DOMContentLoaded", init, {once:true}
        );
    } else {
        init();
    }
})();