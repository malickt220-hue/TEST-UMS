// =====================================
// MENU COMMUN — UMS AFRICA GROUP
// =====================================

const boutonMenu = document.getElementById("bg");
const menu = document.getElementById("menu");

if (boutonMenu && menu) {

    // Ouvrir / fermer le menu
    boutonMenu.addEventListener("click", (event) => {
        event.stopPropagation();

        menu.classList.toggle("open");

        boutonMenu.setAttribute(
            "aria-expanded",
            menu.classList.contains("open")
        );
    });

    // Fermer le menu après un clic à l'extérieur
    document.addEventListener("click", (event) => {
        if (
            !menu.contains(event.target) &&
            !boutonMenu.contains(event.target)
        ) {
            menu.classList.remove("open");
            boutonMenu.setAttribute("aria-expanded", "false");
        }
    });

    // Identifier automatiquement la page active
    const pageActuelle = window.location.pathname.split("/").pop();

    menu.querySelectorAll("a").forEach((lien) => {
        const pageLien = lien.getAttribute("href");

        if (pageLien === pageActuelle) {
            lien.classList.add("active");
        } else {
            lien.classList.remove("active");
        }
    });
}
