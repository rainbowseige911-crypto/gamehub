const games = [
{ name: "Pixel Racer", category: "Racing", description: "Retro racing fun." },
{ name: "Speed Circuit", category: "Racing", description: "Race to the finish." },
{ name: "Space Defender", category: "Action", description: "Defend the galaxy." },
{ name: "Dungeon Quest", category: "Action", description: "Explore a pixel world." },
{ name: "Block Jump", category: "Arcade", description: "Jump through obstacles." },
{ name: "Pixel Breaker", category: "Arcade", description: "Classic arcade action." }
];

let selectedCategory = "All";

const gameArea = document.getElementById("games");
const search = document.getElementById("search");

function displayGames() {
const query = search.value.toLowerCase();

const filtered = games.filter(game => {
const matchesName = game.name.toLowerCase().includes(query);
const matchesCategory =
selectedCategory === "All" ||
game.category === selectedCategory;

return matchesName && matchesCategory;
});

gameArea.innerHTML = "";

if (filtered.length === 0) {
gameArea.innerHTML = "<p>No games found.</p>";
return;
}

filtered.forEach(game => {
const card = document.createElement("div");
card.className = "game-card";

const title = document.createElement("h3");
title.textContent = game.name;

const description = document.createElement("p");
description.textContent = game.description;

const category = document.createElement("small");
category.textContent = game.category;

card.append(title, description, category);
gameArea.appendChild(card);
});
}

document.querySelectorAll("#categories button").forEach(button => {
button.addEventListener("click", () => {
selectedCategory = button.dataset.category;
displayGames();
});
});
{
name: "1v1.LOL Reloaded",
category: "Action",
description: "Play 1v1.LOL Reloaded.",
url: "https://1v1lolreloaded.com"
}
search.addEventListener("input", displayGames);

displayGames();
