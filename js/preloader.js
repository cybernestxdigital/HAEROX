(function () {
    "use strict";

    var root = document.documentElement;

    if (window.matchMedia &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return;
    }

    root.classList.add("hx-loading");

    var finished = false;
    var pageReady = document.readyState === "complete";
    var videoEnded = false;
    var video;
    var loader;

    function dismiss(immediate) {
        if (finished) return;
        finished = true;
        clearTimeout(safetyTimer);

        loader = document.getElementById("hx-preloader");
        video = document.getElementById("hx-preloader-video");

        function cleanup() {
            if (video) video.pause();
            root.classList.remove("hx-loading");
            if (loader) loader.remove();
        }

        if (loader && !immediate) {
            loader.classList.add("hx-exit");
            setTimeout(cleanup, 300);
        } else {
            cleanup();
        }
    }

    var safetyTimer = setTimeout(function () {
        dismiss(false);
    }, 2500);

    function checkReady() {
        if (pageReady && videoEnded) {
            dismiss(false);
        }
    }

    window.addEventListener("load", function () {
        pageReady = true;
        checkReady();
    }, { once: true });

    function initialize() {
        loader = document.getElementById("hx-preloader");
        video = document.getElementById("hx-preloader-video");

        if (finished) {
            if (video) video.pause();
            if (loader) loader.remove();
            return;
        }

        if (!loader || !video) {
            dismiss(true);
            return;
        }

        video.muted = true;
        video.defaultMuted = true;
        video.playsInline = true;

        video.addEventListener("ended", function () {
            videoEnded = true;
            checkReady();
        }, { once: true });

        video.addEventListener("error", function () {
            dismiss(true);
        }, { once: true });

        var source = video.querySelector("source");

        if (source) {
            source.addEventListener("error", function () {
                dismiss(true);
            }, { once: true });
        }

        if (video.ended) {
            videoEnded = true;
            checkReady();
        } else {
            var playback = video.play();

            if (playback && playback.catch) {
                playback.catch(function () {
                    dismiss(true);
                });
            }
        }
    }

    if (document.readyState === "loading") {
        document.addEventListener(
            "DOMContentLoaded", initialize, { once: true }
        );
    } else {
        initialize();
    }

    window.addEventListener("pageshow", function (event) {
        if (event.persisted) dismiss(true);
    });
})();