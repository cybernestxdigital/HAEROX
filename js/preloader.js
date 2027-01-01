(function () {
    "use strict";

    var root = document.documentElement;
    var skip = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    try {
        if (sessionStorage.getItem("hx-loader-v40")) {
            skip = true;
        }
        sessionStorage.setItem("hx-loader-v40", "1");
    } catch (e) {}

    var finished = false;
    var timer;

    function cleanup() {
        root.classList.remove("hx-loading");

        var video = document.getElementById(
            "hx-preloader-video"
        );
        var loader = document.getElementById(
            "hx-preloader"
        );

        if (video) video.pause();
        if (loader) loader.remove();
    }

    function dismiss() {
        if (finished) return;
        finished = true;
        clearTimeout(timer);

        var loader = document.getElementById(
            "hx-preloader"
        );

        if (loader && !skip) {
            loader.classList.add("hx-exit");
            setTimeout(cleanup, 120);
        } else {
            cleanup();
        }
    }

    if (!skip) {
        root.classList.add("hx-loading");
        timer = setTimeout(dismiss, 580);
    }

    function init() {
        if (skip || finished) {
            cleanup();
            return;
        }

        var video = document.getElementById(
            "hx-preloader-video"
        );

        if (!video) {
            dismiss();
            return;
        }

        video.addEventListener("ended", dismiss, {
            once: true
        });

        video.addEventListener("error", dismiss, {
            once: true
        });

        var playback = video.play();

        if (playback && playback.catch) {
            playback.catch(dismiss);
        }
    }

    if (document.readyState === "loading") {
        document.addEventListener(
            "DOMContentLoaded", init, {once:true}
        );
    } else {
        init();
    }

    window.addEventListener("pageshow", function(e) {
        if (e.persisted) {
            clearTimeout(timer);
            finished = true;
            cleanup();
        }
    });
})();