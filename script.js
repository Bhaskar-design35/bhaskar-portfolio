
document.addEventListener("DOMContentLoaded", function () {

    /* ==============================
       MOBILE MENU
    ============================== */

    const menuButton = document.querySelector(".menu-toggle");
    const nav = document.querySelector(".nav");

    if (menuButton && nav) {
document.addEventListener("DOMContentLoaded", function () {

    /* ==============================
       MOBILE MENU
    ============================== */

    const menuButton = document.querySelector(".menu-toggle");
    const nav = document.querySelector(".nav");

    if (menuButton && nav) {
        menuButton.addEventListener("click", function () {
            const isOpen = nav.classList.toggle("open");
            menuButton.setAttribute("aria-expanded", String(isOpen));
        });

        nav.querySelectorAll("a").forEach(function (link) {
            link.addEventListener("click", function () {
                nav.classList.remove("open");
                menuButton.setAttribute("aria-expanded", "false");
            });
        });
    }

    /* ==============================
       FOOTER YEAR
    ============================== */

    const yearElement = document.getElementById("year");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }

});


/* ==============================
   WEBSITE & GRAPHIC DESIGN SLIDERS
============================== */

function initializePortfolioCarousels() {

    if (
        typeof jQuery === "undefined" ||
        typeof jQuery.fn.owlCarousel !== "function"
    ) {
        return;
    }

    jQuery(".portfolio-carousel").each(function () {

        const carousel = jQuery(this);

        if (carousel.hasClass("owl-loaded")) {
            return;
        }

        carousel.owlCarousel({
            items: 3,
            loop: true,
            margin: 20,
            nav: true,
            dots: true,
            autoplay: true,
            autoplayTimeout: 3500,
            autoplaySpeed: 800,
            smartSpeed: 800,
            slideBy: 1,
            autoplayHoverPause: true,
            navText: ["‹", "›"],

            responsive: {
                0: {
                    items: 1
                },
                600: {
                    items: 2
                },
                1000: {
                    items: 3
                }
            }
        });

    });
}

if (document.readyState === "complete") {
    initializePortfolioCarousels();
} else {
    window.addEventListener("load", initializePortfolioCarousels);
}


        menuButton.addEventListener("click", function () {

            const isOpen = nav.classList.toggle("open");

            menuButton.setAttribute("aria-expanded", String(isOpen));

            menuButton.setAttribute(
                "aria-label",
                isOpen ? "Close menu" : "Open menu"
            );

            menuButton.textContent = isOpen ? "✕" : "☰";

        });

        // Close menu after clicking navigation links

        nav.querySelectorAll("a").forEach(function (link) {

            link.addEventListener("click", function () {

                nav.classList.remove("open");

                menuButton.setAttribute("aria-expanded", "false");
                menuButton.setAttribute("aria-label", "Open menu");

                menuButton.textContent = "☰";

            });

        });

    }


    /* ==============================
       FOOTER YEAR
    ============================== */

    const yearElement = document.getElementById("year");

    if (yearElement) {

        yearElement.textContent = new Date().getFullYear();

    }


});


/* ==============================
   OWL CAROUSEL
   WEBSITE + GRAPHIC DESIGN
============================== */

window.addEventListener("load", function () {

    // Check jQuery

    if (typeof jQuery === "undefined") {

        console.error("jQuery is not loaded.");
        return;

    }

    // Check Owl Carousel

    if (typeof jQuery.fn.owlCarousel !== "function") {

        console.error("Owl Carousel is not loaded.");
        return;

    }


    // Initialize all portfolio carousels

    jQuery(".portfolio-carousel").each(function () {

        const carousel = jQuery(this);

        // Prevent duplicate initialization

        if (carousel.hasClass("owl-loaded")) {
            return;
        }


        carousel.owlCarousel({

            // Desktop settings

            items: 3,

            loop: true,

            margin: 20,

            nav: true,

            dots: true,


            // Automatic sliding

            autoplay: true,

            autoplayTimeout: 3500,

            autoplaySpeed: 800,

            autoplayHoverPause: true,


            // Sliding animation

            smartSpeed: 800,

            slideBy: 1,


            // Navigation arrows

            navText: [
                "‹",
                "›"
            ],


            // Responsive settings

            responsive: {

                // Mobile

                0: {
                    items: 1,
                    margin: 15
                },

                // Tablet

                600: {
                    items: 2,
                    margin: 18
                },

                // Desktop

                1000: {
                    items: 3,
                    margin: 20
                }

            }

        });

    });

});
