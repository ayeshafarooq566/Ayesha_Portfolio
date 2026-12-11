// ========================================
// PORTFOLIO JAVASCRIPT
// Ayesha Farooq
// ========================================


document.addEventListener("DOMContentLoaded", function () {


    // ========================================
    // PAGE LOADED
    // ========================================

    console.log("Ayesha Portfolio Loaded Successfully");


    // ========================================
    // SMOOTH SCROLLING
    // ========================================

    document.querySelectorAll('a[href^="#"]').forEach(function (link) {

        link.addEventListener("click", function (event) {

            const href = this.getAttribute("href");

            // Ignore empty "#" links
            if (!href || href === "#") {
                return;
            }

            const target = document.querySelector(href);

            if (target) {

                event.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth"
                });

            }

        });

    });


    // ========================================
    // SCROLL ANIMATION
    // ========================================

    const observer = new IntersectionObserver(
        function (entries) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    entry.target.classList.add("show");

                }

            });

        },
        {
            threshold: 0.15
        }
    );


    document.querySelectorAll("section").forEach(function (section) {

        observer.observe(section);

    });


    // ========================================
    // NAVBAR SCROLL EFFECT
    // ========================================

    const navbar = document.querySelector(".navbar");

    window.addEventListener("scroll", function () {

        if (!navbar) {
            return;
        }

        if (window.scrollY > 50) {

            navbar.classList.add("navbar-scrolled");

        } else {

            navbar.classList.remove("navbar-scrolled");

        }

    });


    // ========================================
    // ACTIVE NAVIGATION LINK
    // ========================================

    const sections = document.querySelectorAll("section");
    const navLinks = document.querySelectorAll(".nav-menu .nav-link");


    window.addEventListener("scroll", function () {

        let currentSection = "";

        sections.forEach(function (section) {

            const sectionTop = section.offsetTop;

            if (window.scrollY >= sectionTop - 200) {

                currentSection = section.getAttribute("id");

            }

        });


        navLinks.forEach(function (link) {

            link.classList.remove("active");

            if (
                link.getAttribute("href") ===
                "#" + currentSection
            ) {

                link.classList.add("active");

            }

        });

    });


    // ========================================
    // THEME SWITCHER
    // ========================================

    const themeToggle =
        document.getElementById("themeToggle");


    const themes = [
        "dark",
        "light",
        "creative"
    ];


    let currentTheme =
        localStorage.getItem("portfolioTheme") || "dark";


    function applyTheme(theme) {

        // Remove previous themes
        document.body.classList.remove(
            "light-theme",
            "creative-theme"
        );


        // ========================================
        // DARK THEME
        // ========================================

        if (theme === "dark") {

            if (themeToggle) {
                themeToggle.textContent = "◐";
            }

        }


        // ========================================
        // LIGHT THEME
        // ========================================

        else if (theme === "light") {

            document.body.classList.add(
                "light-theme"
            );

            if (themeToggle) {
                themeToggle.textContent = "☀";
            }

        }


        // ========================================
        // CREATIVE THEME
        // ========================================

        else if (theme === "creative") {

            document.body.classList.add(
                "creative-theme"
            );

            if (themeToggle) {
                themeToggle.textContent = "✦";
            }

        }


        // Remember theme
        localStorage.setItem(
            "portfolioTheme",
            theme
        );

    }


    // Apply saved theme

    if (themeToggle) {

        applyTheme(currentTheme);


        // Change theme when clicked

        themeToggle.addEventListener(
            "click",
            function () {

                let currentIndex =
                    themes.indexOf(currentTheme);


                let nextIndex =
                    (currentIndex + 1) % themes.length;


                currentTheme =
                    themes[nextIndex];


                applyTheme(currentTheme);

            }
        );

    }


    // ========================================
    // MOBILE NAVIGATION
    // ========================================

    const menuToggle =
        document.getElementById("menuToggle");

    const navMenu =
        document.getElementById("navMenu");


    // Check that mobile navigation exists

    if (menuToggle && navMenu) {


        // ========================================
        // OPEN / CLOSE MENU
        // ========================================

        menuToggle.addEventListener(
            "click",
            function () {

                navMenu.classList.toggle("active");


                if (navMenu.classList.contains("active")) {

                    menuToggle.textContent = "✕";

                    menuToggle.setAttribute(
                        "aria-label",
                        "Close navigation menu"
                    );

                } else {

                    menuToggle.textContent = "☰";

                    menuToggle.setAttribute(
                        "aria-label",
                        "Open navigation menu"
                    );

                }

            }
        );


        // ========================================
        // CLOSE MENU WHEN LINK IS CLICKED
        // ========================================

        const mobileLinks =
            navMenu.querySelectorAll(".nav-link");


        mobileLinks.forEach(function (link) {

            link.addEventListener(
                "click",
                function () {

                    navMenu.classList.remove("active");

                    menuToggle.textContent = "☰";

                    menuToggle.setAttribute(
                        "aria-label",
                        "Open navigation menu"
                    );

                }
            );

        });


        // ========================================
        // CLOSE MENU WHEN CLICKING OUTSIDE
        // ========================================

        document.addEventListener(
            "click",
            function (event) {

                const clickedInsideMenu =
                    navMenu.contains(event.target);

                const clickedToggle =
                    menuToggle.contains(event.target);


                if (
                    !clickedInsideMenu &&
                    !clickedToggle
                ) {

                    navMenu.classList.remove("active");

                    menuToggle.textContent = "☰";

                    menuToggle.setAttribute(
                        "aria-label",
                        "Open navigation menu"
                    );

                }

            }
        );

    }


});
