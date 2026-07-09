console.log("Map JS Loaded");

const mapDiv = document.getElementById("map");
console.log(mapDiv);
const listingLocation = mapDiv.dataset.location;
const country = mapDiv.dataset.country;

const homeIcon = L.icon({
    iconUrl: "https://cdn-icons-png.flaticon.com/512/684/684908.png",

    iconSize: [40,40],

    iconAnchor:[20,40],

    popupAnchor:[0,-35]
});


const lat = parseFloat(mapDiv.dataset.lat);
const lng = parseFloat(mapDiv.dataset.lng);



const title = mapDiv.dataset.title;


console.log("Latitude:", lat);
console.log("Longitude:", lng);

const map = L.map("map", {
    scrollWheelZoom: false,
});

map.setView([lat, lng], 14);

console.log("Map Created");

L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution:
'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
}).addTo(map);

console.log("Tiles Added");



L.marker([lat,lng],{
    icon:homeIcon
}).addTo(map)
    .bindPopup(`
        <div class="map-popup">
            <h6> 🏡 ${title}</h6>
            <p> ${listingLocation}, ${country} </p>
            <small>📍 Approximate location shown. Exact address provided after booking. </small>
        </div>
    `)
    .openPopup();

    L.circle([lat, lng], {
    radius: 250,
    color: "#ff385c",
    fillColor: "#ff385c",
    fillOpacity: 0.15,
    weight: 2,
}).addTo(map);

const area = L.circle([lat, lng], {
    radius: 250,
    color: "#ff385c",
    fillColor: "#ff385c",
    fillOpacity: 0.15,
    weight: 2,
}).addTo(map);

map.fitBounds(area.getBounds(), {
    padding: [30, 30]
});

    map.zoomControl.setPosition("topright");

console.log("Marker Added");