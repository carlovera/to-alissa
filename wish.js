const form = document.getElementById("form");
const hasil = document.getElementById("output");
const message = document.getElementById("message");
const showWish = document.getElementById("show-wish");
const nextButton = document.getElementById("next-button");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const formData = new FormData(form);
  const wish = formData.get("wish");

  hasil.innerHTML = `<p><strong></strong> ${wish}</p>`;
  form.style.display = "none";
  hasil.style.display = "block";
  form.classList.add("fade-out");
  message.style.display = "block";
  message.classList.add("fade-in");
  showWish.innerHTML = `<p><strong></strong> ${wish}</p>`;
  nextButton.style.display = "block";
  nextButton.classList.add("fade-in");
});

// === AUDIO PLAYER ===
let currentTrack = 0;
let isPlaying = false; // tambahin biar gak error

const audio = document.getElementById("background-audio");
const songIndicator = document.getElementById("songIndicator");
const progressFill = document.getElementById("progressFill");
const currentTimeEl = document.getElementById("currentTime");
const totalTimeEl = document.getElementById("totalTime");
const mainPlayButton = document.getElementById("mainPlay");

const tracks = [
  {
    title: "One Call Away - Charlie Puth",
    src: "one_call_away.mp3",
  },
  {
    title: "Perfect - Ed Sheeran",
    src: "perfect.mp3",
  },
  {
    title: "She Will Be Loved - Maroon 5",
    src: "she_will_be_loved.mp3",
  },
];

function formatTime(seconds) {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}

function loadTrack(index) {
  currentTrack = index;
  const track = tracks[index];
  audio.src = track.src;
  songIndicator.textContent = track.title;
  audio.load();
  // jangan auto play, tunggu user klik
  mainPlayButton.innerHTML = "▶";
  isPlaying = false;
}

function togglePlaylist() {
  if (isPlaying) {
    audio.pause();
    mainPlayButton.innerHTML = "▶";
    isPlaying = false;
  } else {
    audio.play();
    mainPlayButton.innerHTML = "⏸";
    isPlaying = true;
  }
}

function nextTrack() {
  currentTrack = (currentTrack + 1) % tracks.length;
  loadTrack(currentTrack);
  togglePlaylist(); // langsung play setelah ganti
}

function previousTrack() {
  currentTrack = (currentTrack - 1 + tracks.length) % tracks.length;
  loadTrack(currentTrack);
  togglePlaylist(); // langsung play setelah ganti
}

// === Update progress bar otomatis ===
audio.addEventListener("timeupdate", () => {
  if (audio.duration) {
    const progressPercent = (audio.currentTime / audio.duration) * 100;
    progressFill.style.width = progressPercent + "%";
    currentTimeEl.textContent = formatTime(audio.currentTime);
    totalTimeEl.textContent = formatTime(audio.duration);
  }
});

// === Klik progress bar untuk seek ===
function seekTo(event) {
  const progressBar = event.currentTarget;
  const rect = progressBar.getBoundingClientRect();
  const x = event.clientX - rect.left;
  const percentage = x / rect.width;
  audio.currentTime = percentage * audio.duration;
}

// === Auto next kalau lagu selesai ===
audio.addEventListener("ended", nextTrack);

// === Inisialisasi pertama kali ===
loadTrack(currentTrack);
