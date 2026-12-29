// GET FRIEND NAME FROM URL

const urlParams = new URLSearchParams(window.location.search);

const friend = urlParams.get("name");

const friendName = document.getElementById("friendName");

if (friend) {
    friendName.textContent = "Dear " + friend + " 💜";
}

// SURPRISE BUTTON FUNCTIONALITY

const surpriseBtn = document.getElementById("surpriseBtn");

const surpriseMessage = document.getElementById("surpriseMessage");

surpriseBtn.addEventListener("click", function() {

    surpriseMessage.classList.remove("hidden");

    surpriseBtn.textContent = "Surprise Opened 💜";

    surpriseBtn.disabled = true;

});

// SPARKLE EFFECTS
const sparkleContainer = document.querySelector(".sparkle-container");

function createSparkle() {
    const sparkle = document.createElement("span");

    sparkle.classList.add("sparkle");
    sparkle.textContent = "✦";

    sparkle.style.left = Math.random() * 100 + "vw";
    sparkle.style.top = Math.random() * 100 + "vh";

    sparkleContainer.appendChild(sparkle);

    setTimeout(() => {
        sparkle.remove();
    }, 3000);
}

setInterval(createSparkle, 500);