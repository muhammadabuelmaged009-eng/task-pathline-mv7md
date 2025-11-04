// Get elements
const policeImg = document.getElementById("policeImg");
const sirenSound = document.getElementById("sirenSound");
const mainTitle = document.getElementById("mainTitle");
const funButton = document.getElementById("funButton");
const message = document.getElementById("message");

// 1️⃣ Play siren sound when image is clicked
policeImg.addEventListener("click", () => {
    sirenSound.currentTime = 0; // restart sound if clicked again
    sirenSound.play();
});

// 2️⃣ Show a fun message when clicking the title
mainTitle.addEventListener("click", () => {
    alert("👮 Police officers are our real-life heroes!");
});

// 3️⃣ Random message when clicking the button
const messages = [
    "🚓 Police officers keep us safe every day!",
    "👮 Be brave, be kind, be fair — like a police officer!",
    "🚦 Always follow the rules to help others!",
    "💙 Helping people is the best part of being a police officer!"
];

funButton.addEventListener("click", () => {
    const randomIndex = Math.floor(Math.random() * messages.length);
    message.textContent = messages[randomIndex];
    message.classList.remove("hidden");
    message.style.color = "#1976d2";
    message.style.fontSize = "1.2em";
    message.style.fontWeight = "bold";
});
