// Fade animation
const fades = document.querySelectorAll(".fade");

window.addEventListener("scroll", () => {
  fades.forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) {
      el.classList.add("visible");
    }
  });
});

// Music play
function playMusic() {
  document.getElementById("bgMusic").play();
}

// Confetti
function forever() {
  confetti({
    particleCount: 200,
    spread: 120,
    origin: { y: 0.6 }
  });

  setTimeout(() => {
    alert("Forever starts now ❤️💍");
  }, 1000);
}

// Floating petals
const petalsContainer = document.querySelector(".petals");

for (let i = 0; i < 20; i++) {
  const petal = document.createElement("span");
  petal.innerHTML = "🌸";
  petal.style.left = Math.random() * 100 + "vw";
  petal.style.animationDuration = (Math.random() * 5 + 5) + "s";
  petalsContainer.appendChild(petal);
}

function checkPassword() {
  const correctPassword = "preeti29";  // change this to your secret
  const entered = document.getElementById("passwordInput").value;

  if (entered === correctPassword) {
    document.getElementById("lockScreen").style.display = "none";
    document.getElementById("mainContent").style.display = "block";
  } else {
    alert("Wrong password ❤️ Try again.");
  }
}