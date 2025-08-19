// 🎉 Confetti
function createConfetti() {
  const confetti = document.createElement("div");
  confetti.classList.add("confetti");
  confetti.style.left = Math.random() * window.innerWidth + "px";
  confetti.style.backgroundColor = ["#ff4fa1","#ff77aa","#ffccf9","#ffc3a0","#a18cd1"][Math.floor(Math.random()*5)];
  confetti.style.animationDuration = 2 + Math.random() * 3 + "s";
  document.body.appendChild(confetti);
  setTimeout(() => confetti.remove(), 5000);
}
setInterval(createConfetti, 200);

// 🎈 Balon terbang
function createBalloon() {
  const balloon = document.createElement("div");
  balloon.classList.add("balloon");
  balloon.style.left = Math.random() * window.innerWidth + "px";
  balloon.style.backgroundColor = ["#ff4fa1","#77dd77","#779ecb","#f49ac2"][Math.floor(Math.random()*4)];
  balloon.style.animationDuration = 5 + Math.random() * 5 + "s";
  document.body.appendChild(balloon);
  setTimeout(() => balloon.remove(), 10000);
}
setInterval(createBalloon, 1500);

// 🎶 Musik control
const music = document.getElementById("birthdayMusic");
const toggleBtn = document.getElementById("toggleMusic");
toggleBtn.addEventListener("click", () => {
  if (music.paused) {
    music.play();
    toggleBtn.textContent = "🔊 Pause Musik";
  } else {
    music.pause();
    toggleBtn.textContent = "▶️ Putar Musik";
  }
});

// 📸 Klik foto
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".gallery-scroll img").forEach(img => {
    img.addEventListener("click", () => {
      alert("📸 Kenangan indah! Semoga makin banyak momen bahagia 💖");
    });
  });
});

// 🎁 Popup kejutan setelah 5 detik
setTimeout(() => {
  document.getElementById("popup").style.display = "flex";
}, 5000);
document.getElementById("closePopup").addEventListener("click", () => {
  document.getElementById("popup").style.display = "none";
});
