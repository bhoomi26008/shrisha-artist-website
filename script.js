document.addEventListener("DOMContentLoaded", function () {
    const menuButton = document.getElementById("menuButton");
    const siteNav = document.getElementById("siteNav");
    const navItems = document.querySelectorAll(".site-nav a");

    if (menuButton && siteNav) {
        menuButton.addEventListener("click", function () {
            siteNav.classList.toggle("show-menu");

            if (siteNav.classList.contains("show-menu")) {
                menuButton.textContent = "Close menu";
            } else {
                menuButton.textContent = "Menu";
            }
        });

        for (const navItem of navItems) {
            navItem.addEventListener("click", function () {
                siteNav.classList.remove("show-menu");
                menuButton.textContent = "Menu";
            });
        }
    }
});
