const API_KEY = "pqgNNtBzFdNPZYgJJwtP0vUSFbT6CW00A2QpseqBQ9TrU3u0DphMr2rY";

async function searchColors() {

    const word = document
        .getElementById("wordInput").value.trim();

    if (!word) {
        alert("Please enter a word");
        return;
    }

    const grid = document.getElementById("colorGrid");
    grid.innerHTML = "<h2>Loading...</h2>";

    try {

        const response = await fetch(
            `https://api.pexels.com/v1/search?query=${word}&per_page=20`,
            {
                headers: {
                    Authorization: API_KEY
                }
            }
        );

        const data = await response.json();

        grid.innerHTML = "";

        const colors = [];

        data.photos.forEach(photo => {

            const color = photo.avg_color;

            if (isValidColor(color)) {
                colors.push(color);
            }

        });

        const uniqueColors = [...new Set(colors)];

        if (uniqueColors.length === 0) {
            grid.innerHTML = "<h2>No colors found</h2>";
            return;
        }

        uniqueColors.forEach(color => {

            const card = document.createElement("div");

            card.className = "color-card";

            card.style.backgroundColor = color;

            card.innerHTML = `
                <div class="color-text">
                    ${color}
                </div>
            `;

            grid.appendChild(card);

        });

    } catch (error) {

        console.error(error);

        grid.innerHTML =
            "<h2>Error fetching colors</h2>";
    }
}

function isValidColor(hex) {

    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);

    const brightness =
        (r * 299 + g * 587 + b * 114) / 1000;

    return brightness > 70 && brightness < 220;
}

document
    .getElementById("wordInput")
    .addEventListener("keypress", function (e) {

        if (e.key === "Enter") {
            searchColors();
        }

    });