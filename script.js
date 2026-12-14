
// Generate stars in the night sky
const stars = document.getElementById("stars");

for (let i = 0; i < 100; i++) {
    const star = document.createElement("div");

    star.className = "star";
    star.style.left = Math.random() * 100 + "vw";
    star.style.top = Math.random() * 100 + "vh";

    const size = Math.random() * 2 + 1;

    star.style.width = size + "px";
    star.style.height = size + "px";
    star.style.animationDelay = Math.random() * 3 + "s";

    stars.appendChild(star);
}

// Letter controls
const envelope = document.getElementById("envelope");
const letter = document.getElementById("letter");
const messenger = document.getElementById("messenger");
const instruction = document.getElementById("instruction");
const closeLetter = document.getElementById("closeLetter");

// Magical arrival sequence
instruction.textContent = "An owl is on its way to you...";
envelope.disabled = true;

setTimeout(() => {
    instruction.textContent = "Your Owl has arrived!";
    envelope.disabled = false;
}, 3000);


// Open the letter
envelope.addEventListener("click", () => {
    letter.hidden = false;
    messenger.hidden = true;
    instruction.textContent = "Your owl has delivered its message.";
});

// Close the letter
closeLetter.addEventListener("click", () => {
    letter.hidden = true;
    messenger.hidden = false;
    instruction.textContent = "A special delivery for you...";
});
