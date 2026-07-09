const axios = require("axios");

async function geocode(location) {
    try {
        const response = await axios.get(
            "https://nominatim.openstreetmap.org/search",
            {
                params: {
                    q: location,
                    format: "json",
                    limit: 1,
                },
                headers: {
                    "User-Agent": "Homigo/1.0",
                },
            }
        );

        if (response.data.length === 0) {
            return null;
        }

        return {
            type: "Point",
            coordinates: [
                parseFloat(response.data[0].lon), // longitude first
                parseFloat(response.data[0].lat), // latitude second
            ],
        };
    } catch (err) {
        console.log("Geocoding Error:", err.message);
        return null;
    }
}

module.exports = geocode;