// Select containers
// const imageDiv = document.querySelector(".image");
const titleDiv = document.querySelector(".title");
const desDiv = document.querySelector(".des");

// --- Create <img> dynamically ---
// const img = document.createElement("img");
// img.src = "https://igimage.indiaglitz.com/telugu/home/prabhas-181024-1.jpg";
// img.alt = "Prabhas";
// imageDiv.appendChild(img);

// --- Create <h1> dynamically ---
const title = document.createElement("h1");
title.textContent = "Prabhas";
titleDiv.appendChild(title);

// --- Create <p> dynamically ---
const paragraph = document.createElement("p");
paragraph.textContent = "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Magni fugit atque deserunt similique soluta! Dicta saepe debitis fugit minima voluptas id libero praesentium ipsam, veritatis esse, odit earum eius necessitatibus!";
desDiv.appendChild(paragraph);

// --- Create <button> dynamically ---
const button = document.createElement("button");
button.textContent = "Click More";
desDiv.appendChild(button);

// --- Add functionality to button ---
button.addEventListener("click", () => {
    // alert("More details about Prabhas coming soon 🚀");
});
