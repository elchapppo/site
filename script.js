// Affiche automatiquement l'année dans le pied de page.
var yearElement = document.getElementById("year");
if (yearElement !== null) {
    yearElement.textContent = new Date().getFullYear();
}

// Ouvre et ferme le menu sur les petits écrans.
var menuButton = document.querySelector(".menu-button");
var mainNav = document.querySelector(".main-nav");

if (menuButton !== null && mainNav !== null) {
    menuButton.addEventListener("click", function () {
        var isOpen = mainNav.classList.toggle("open");
        menuButton.setAttribute("aria-expanded", isOpen);
    });
}

// Filtre les projets selon la catégorie choisie.
var filterButtons = document.querySelectorAll(".filter-button");
var projectCards = document.querySelectorAll(".project-card[data-category]");

for (var i = 0; i < filterButtons.length; i++) {
    filterButtons[i].addEventListener("click", function () {
        var selectedFilter = this.getAttribute("data-filter");

        for (var j = 0; j < filterButtons.length; j++) {
            filterButtons[j].classList.remove("active");
        }
        this.classList.add("active");

        for (var k = 0; k < projectCards.length; k++) {
            var category = projectCards[k].getAttribute("data-category");

            if (selectedFilter === "all" || selectedFilter === category) {
                projectCards[k].classList.remove("hidden");
            } else {
                projectCards[k].classList.add("hidden");
            }
        }
    });
}
