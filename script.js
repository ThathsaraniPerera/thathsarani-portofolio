// =========================
// PORTFOLIO JAVASCRIPT
// =========================

document.addEventListener("DOMContentLoaded", function () {

    console.log(
        "Thathsarani Perera's portfolio loaded successfully! 💜"
    );


    // =========================
    // NAVIGATION
    // =========================

    const navLinks =
        document.querySelectorAll("nav a");

    navLinks.forEach(function (link) {

        link.addEventListener("click", function () {

            console.log(
                "Navigation:",
                link.textContent
            );

        });

    });


    // =========================
    // PROFILE PHOTO
    // =========================

    const profilePhoto =
        document.querySelector(".profile-photo");

    if (profilePhoto) {

        profilePhoto.addEventListener(
            "click",
            function () {

                profilePhoto.classList.toggle(
                    "photo-clicked"
                );

            }
        );

    }


    // =========================
    // NAVIGATION SHADOW
    // =========================

    window.addEventListener(
        "scroll",
        function () {

            const nav =
                document.querySelector("nav");

            if (window.scrollY > 50) {

                nav.style.boxShadow =
                    "0 8px 30px rgba(142, 107, 191, 0.20)";

            } else {

                nav.style.boxShadow =
                    "0 5px 25px rgba(142, 107, 191, 0.12)";

            }

        }
    );


    // =========================
    // PROJECT HOVER
    // =========================

    const projectCards =
        document.querySelectorAll(
            ".project-card"
        );

    projectCards.forEach(function (card) {

        card.addEventListener(
            "mouseenter",
            function () {

                card.style.cursor =
                    "pointer";

            }
        );

    });


    // =========================
    // SOCIAL MEDIA
    // =========================

    const socialLinks =
        document.querySelectorAll(
            ".social-links a"
        );

    socialLinks.forEach(function (link) {

        link.addEventListener(
            "click",
            function () {

                console.log(
                    "Social media link opened."
                );

            }
        );

    });


    // =========================
    // WELCOME MESSAGE
    // =========================

    setTimeout(function () {

        console.log(
            "Welcome to my personal portfolio! 🚀"
        );

    }, 1000);

});