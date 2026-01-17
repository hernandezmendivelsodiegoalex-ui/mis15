const music = document.getElementById("music");
const btn = document.getElementById("music-btn");

let playing = false;

btn.addEventListener("click", () => {
  if (!playing) {
    music.play();
    btn.textContent = "⏸ Música";
  } else {
    music.pause();
    btn.textContent = "▶ Música";
  }
  playing = !playing;
});
