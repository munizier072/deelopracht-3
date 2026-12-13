// Laadt de projecten uit json/projecten.json en toont ze als kaartjes
const lijst = document.querySelector("#projecten");
const sjabloon = document.querySelector("#project-sjabloon");
const melding = document.querySelector("#melding");
const filterKnoppen = document.querySelectorAll(".filter-knop");

let alleProjecten = [];

function toonMelding(tekst, isFout) {
    melding.textContent = tekst;
    melding.hidden = false;
    melding.classList.toggle("text-red-700", isFout);
}

function maakKaartje(project) {
    const kaartje = sjabloon.content.cloneNode(true);

    kaartje.querySelector(".project-titel").textContent = project.titel;
    kaartje.querySelector(".project-samenvatting").textContent = project.samenvatting;

    const afbeelding = kaartje.querySelector(".project-afbeelding");
    afbeelding.src = project.afbeelding;
    afbeelding.alt = project.alt;

    // Labels zoals "Web" en "School"
    const tags = kaartje.querySelector(".project-tags");
    project.tags.forEach((tag) => {
        const li = document.createElement("li");
        li.textContent = tag;
        li.className = "rounded-full bg-[#F3D6C7] px-3 py-1 text-xs font-bold";
        tags.appendChild(li);
    });
    if (project.tags.length === 0) {
        tags.remove();
    }

    const link = kaartje.querySelector(".project-link");
    link.href = project.link;
    link.setAttribute("aria-label", (project.klaar ? "Bekijk project: " : "Binnenkort: ") + project.titel);
    kaartje.querySelector(".project-knoptekst").textContent = project.klaar ? "Bekijk project" : "Binnenkort";

    return kaartje;
}

function toonProjecten(categorie) {
    lijst.innerHTML = "";

    const gekozen = categorie === "alles"
        ? alleProjecten
        : alleProjecten.filter((project) => project.categorieen.includes(categorie));

    // Toestand: leeg
    if (gekozen.length === 0) {
        toonMelding("Er zijn nog geen projecten in deze categorie.", false);
        return;
    }

    gekozen.forEach((project) => {
        lijst.appendChild(maakKaartje(project));
    });
    melding.hidden = true;
}

// Filterknoppen: de gekozen knop krijgt aria-pressed="true"
filterKnoppen.forEach((knop) => {
    knop.addEventListener("click", () => {
        filterKnoppen.forEach((andereKnop) => {
            andereKnop.setAttribute("aria-pressed", "false");
        });
        knop.setAttribute("aria-pressed", "true");
        toonProjecten(knop.dataset.filter);
    });
});

async function laadProjecten() {
    // Toestand: laden
    toonMelding("Projecten laden…", false);

    try {
        const antwoord = await fetch("json/projecten.json");
        if (!antwoord.ok) {
            throw new Error("HTTP-status " + antwoord.status);
        }
        alleProjecten = await antwoord.json();

        // Toestand: leeg
        if (alleProjecten.length === 0) {
            toonMelding("Er zijn nog geen projecten om te tonen.", false);
            return;
        }

        toonProjecten("alles");
    } catch (fout) {
        // Toestand: fout
        console.error(fout);
        toonMelding("De projecten konden niet geladen worden. Probeer het later opnieuw.", true);
    }
}

laadProjecten();
