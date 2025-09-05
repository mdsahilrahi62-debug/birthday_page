window.onload = function() {
  // Name + Age
  document.getElementById("birthdayName").innerText = "🎉 Happy 24th Birthday Zaryab! 🎂";

  // Message + From
  document.getElementById("birthdayMessage").innerText = "💌 From Tamanna — Wishing you endless joy, love & success ❤";
};

// Play music function
function playMusic() {
  document.getElementById("birthdayMusic").play();
}

// Confetti
function launchConfetti() {
  confetti({
    particleCount: 200,
    spread: 100,
    origin: { y: 0.6 }
  });
}