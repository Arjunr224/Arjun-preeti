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

  // Confetti blast
  confetti({
    particleCount: 250,
    spread: 150,
    origin: { y: 0.6 }
  });

  // Show forever overlay
  const overlay = document.getElementById("foreverOverlay");
  overlay.classList.add("show");

  // Floating hearts effect
  for (let i = 0; i < 30; i++) {
    const heart = document.createElement("div");
    heart.innerHTML = "❤️";
    heart.style.position = "fixed";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.bottom = "-20px";
    heart.style.fontSize = "20px";
    heart.style.animation = "floatUp 3s linear forwards";
    document.body.appendChild(heart);

    setTimeout(() => {
      heart.remove();
    }, 3000);
  }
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
  const correctPassword = "usforever";  // change this to your secret
  const entered = document.getElementById("passwordInput").value;

  if (entered === correctPassword) {
    document.getElementById("lockScreen").style.display = "none";
    document.getElementById("mainContent").style.display = "block";
  } else {
    alert("Wrong password ❤️ Try again.");
  }

  const video = document.getElementById("loveVideo");
const bgMusic = document.getElementById("bgMusic");

// When video starts playing → stop music
video.addEventListener("play", function() {
  bgMusic.pause();
});

// Optional: When video ends → resume music
video.addEventListener("ended", function() {
  bgMusic.play();
});
}