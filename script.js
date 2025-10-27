const coin = document.getElementById("coin");
const btn = document.getElementById("flip");

btn.addEventListener("click", () => {
  const isTails = Math.random() < 0.5;

  coin.classList.add("spinning");

  coin.addEventListener(
    "animationend",
    () => {
      coin.classList.remove("spinning");
      if (isTails) {
        coin.classList.add("show-tails");
      } else {
        coin.classList.remove("show-tails");
      }
    },
    { once: true }
  );
});
