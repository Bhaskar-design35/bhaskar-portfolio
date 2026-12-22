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
      menuButton.setAttribute(
        "aria-label",
        isOpen ? "Close menu" : "Open menu"
      );

      menuButton.textContent = isOpen ? "✕" : "☰";

    });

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


  /* ==============================
     OWL CAROUSEL
  ============================== */

  if (typeof jQuery !== "undefined" && jQuery.fn.owlCarousel) {

    jQuery(".portfolio-carousel").owlCarousel({

      loop: true,
      margin: 20,
      nav: true,
      dots: true,

      autoplay: true,
      autoplayTimeout: 3500,
      autoplaySpeed: 800,
      autoplayHoverPause: true,

      smartSpeed: 800,
      slideBy: 1,

      navText: [
        "‹",
        "›"
      ],

      responsive: {

        0: {
          items: 1,
          margin: 15
        },

        600: {
          items: 2,
          margin: 18
        },

        1000: {
          items: 3,
          margin: 20
        }

      }

    });

  } else {
    console.error("Owl Carousel or jQuery could not be loaded.");
  }

});
