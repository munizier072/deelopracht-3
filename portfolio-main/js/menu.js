// Submenu met alle projecten onder "Portfolio" in het hoofdmenu
const menuItem = document.querySelector("#portfolio-menu-item");
const submenuKnop = document.querySelector("#submenu-knop");
const submenu = document.querySelector("#submenu-projecten");

function openSubmenu() {
    submenu.hidden = false;
    submenuKnop.setAttribute("aria-expanded", "true");
}

function sluitSubmenu() {
    submenu.hidden = true;
    submenuKnop.setAttribute("aria-expanded", "false");
}

// Klik op het pijltje: submenu openen of sluiten
submenuKnop.addEventListener("click", () => {
    if (submenu.hidden) {
        openSubmenu();
    } else {
        sluitSubmenu();
    }
});

// Escape sluit het submenu en zet de focus terug op de knop
document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !submenu.hidden) {
        sluitSubmenu();
        submenuKnop.focus();
    }
});

// Het submenu sluit als de focus het menu-item verlaat
menuItem.addEventListener("focusout", (event) => {
    if (!menuItem.contains(event.relatedTarget)) {
        sluitSubmenu();
    }
});

// Het submenu sluit als je ergens anders op de pagina klikt
document.addEventListener("click", (event) => {
    if (!menuItem.contains(event.target)) {
        sluitSubmenu();
    }
});
