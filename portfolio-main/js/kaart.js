// Coördinaten van station Antwerpen-Centraal (breedtegraad, lengtegraad)
const plek = [51.21725, 4.42118];

// Kaart maken in de div met id "kaart" en inzoomen op de plek
const kaart = L.map("kaart").setView(plek, 17);

// Kaarttegels van OpenStreetMap, met bronvermelding
L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
}).addTo(kaart);

// Speld met tekstballon die meteen openstaat
L.marker(plek)
    .addTo(kaart)
    .bindPopup("Station Antwerpen-Centraal")
    .openPopup();

// Rechthoek rond het station
L.rectangle([[51.2163, 4.4195], [51.2182, 4.4228]], {
    color: "#38221D",
    weight: 2
}).addTo(kaart);
