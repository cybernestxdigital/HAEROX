/* HAEROX - Lightweight Premium Interactions */

(function () {
    "use strict";

    function initPremiumExperience() {
        if (
            window.matchMedia &&
            window.matchMedia(
                "(prefers-reduced-motion: reduce)"
            ).matches
        ) {
            return;
        }

        if (!("IntersectionObserver" in window)) {
            return;
        }

        const selectors = [
            ".portfolio-item",
            ".blog-card",
            ".team-member",
            ".approach-row",
            ".hx-sp-step",
            ".hx-sp-benefit"
        ].join(",");

        const elements = document.querySelectorAll(selectors);

        const observer = new IntersectionObserver(
            function (entries) {
                entries.forEach(function (entry) {
                    if (!entry.isIntersecting) return;

                    const element = entry.target;

                    if (
                        !element.matches(
                            ".fade-up, .img-reveal, .text-reveal"
                        )
                    ) {
                        element.classList.add("hx-premium-enter");
                    }

                    observer.unobserve(element);
                });
            },
            {
                threshold: 0.12
            }
        );

        elements.forEach(function (element) {
            observer.observe(element);
        });
    }

    if (document.readyState === "loading") {
        document.addEventListener(
            "DOMContentLoaded",
            initPremiumExperience,
            { once: true }
        );
    } else {
        initPremiumExperience();
    }
})();

/* V3 spotlight enhancement; no content or form changes. */
(function(){
  function init(){
    if(!document.body.hasAttribute('data-hx-page') || !window.matchMedia('(hover: hover) and (pointer: fine)').matches || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    document.querySelectorAll('.service-item,.portfolio-item,.journal-card,.hx-sp-benefit,.hx-sp-step,.testimonial-card,.contact-card').forEach(function(el){
      el.classList.add('hx-v3-spot');
      el.addEventListener('pointermove',function(e){var r=el.getBoundingClientRect();el.style.setProperty('--hx-x',(e.clientX-r.left)+'px');el.style.setProperty('--hx-y',(e.clientY-r.top)+'px');},{passive:true});
    });
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();





/* V3.6 - Repeatable scroll and navigation */

(function () {
    "use strict";

    function initScroll() {
        if (!document.body.hasAttribute("data-hx-page")) return;
        if (!("IntersectionObserver" in window)) return;

        if (window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches) return;

        var lastY = window.scrollY;
        var direction = "down";

        window.addEventListener("scroll", function () {
            var currentY = window.scrollY;

            if (currentY !== lastY) {
                direction = currentY > lastY ? "down" : "up";
            }

            lastY = currentY;
        }, {passive:true});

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
            function (entries) {
                entries.forEach(function (entry) {
                    var el = entry.target;

                    if (entry.isIntersecting) {
                        if (el.classList.contains(
                            "hx36-visible"
                        )) return;

                        el.classList.toggle(
                            "hx36-from-top",
                            direction === "up"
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

        var counters = new WeakMap();
        var elements = Array.from(
            document.querySelectorAll(selectors)
        );

        elements.forEach(function (el) {
            if (el.closest(
                ".hero,.about-hero,header,footer," +
                "form,dialog,#hx-preloader"
            )) return;

            if (!el.getClientRects().length) return;

            var parent = el.parentElement;

            if (parent && parent.closest(
                ".hx36-reveal"
            )) return;

            el.classList.add("hx36-reveal");

            if (el.matches(
                "img,.about-showcase-inner"
            )) {
                el.classList.add("hx36-image");
            }

            var index = counters.get(parent) || 0;
            counters.set(parent,index + 1);

            el.style.setProperty(
                "--hx36-delay",
                Math.min(index * 65,195) + "ms"
            );

            observer.observe(el);
        });
    }

    function init() {
        initScroll();
    }

    if (document.readyState === "loading") {
        document.addEventListener(
            "DOMContentLoaded",init,{once:true}
        );
    } else {
        init();
    }
})();

/* END V3.6 */
