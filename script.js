// ------------------- Page Navigation -------------------
function showPage(pageId) {
  document.querySelectorAll('.page').forEach(page => page.classList.remove('active'));
  document.getElementById(pageId).classList.add('active');
}

// ------------------- Songs -------------------
const songs = [
  { title: "Shit", artist: "Lil Nabil", src: "audio/Shit.mp3", cover: "images/shit.jpg", bg: "images/shit.jpg" },
  { title: "Rock Star", artist: "Lil Nabil", src: "audio/Rock-Star.mp3", cover: "images/rock-star.jpg", bg: "images/rock-star.jpg" },
  { title: "My Time", artist: "Lil Nabil", src: "audio/My-Time.m4a", cover: "images/my-time.jpg", bg: "images/my-time.jpg" },
  { title: "My Style", artist: "Lil Nabil", src: "audio/My-Style.m4a", cover: "images/my-style.jpg", bg: "images/my-style.jpg" },
  { title: "Legend", artist: "Lil Nabil", src: "audio/Legend.m4a", cover: "images/legend.jpg", bg: "images/legend.jpg" },
  { title: "Bank Account", artist: "Lil Nabil", src: "audio/Bank-Account.m4a", cover: "images/bank-account.jpg", bg: "images/bank-account.jpg" }
];

let currentIndex = 0;
let isPlaying = false;
let isLoop = false;
let isShuffle = false;

const playlist = document.getElementById("playlist");
const audio = document.createElement("audio");
const nowTitle = document.getElementById("nowTitle");
const nowArtist = document.getElementById("nowArtist");
const coverImg = document.getElementById("coverImg");
const player = document.getElementById("player");
const playerBg = document.querySelector(".player-bg");
const playBtn = document.getElementById("playBtn");
const nextBtn = document.getElementById("nextBtn");
const prevBtn = document.getElementById("prevBtn");
const loopBtn = document.getElementById("loopBtn");
const shuffleBtn = document.getElementById("shuffleBtn");
const downloadBtn = document.getElementById("downloadBtn");
const progress = document.getElementById("progress");
const closePlayer = document.getElementById("closePlayer");

// ------------------- Playlist -------------------
songs.forEach((song, index) => {
  const div = document.createElement("div");
  div.className = "song";
  div.innerHTML = `<strong>${song.title}</strong><br><small>${song.artist}</small>`;
  div.addEventListener("click", () => {
    loadSong(index);
    openPlayer();
    playSong();
  });
  playlist.appendChild(div);
});

// ------------------- Load Song -------------------
function loadSong(index) {
  currentIndex = index;
  audio.src = songs[index].src;
  nowTitle.textContent = songs[index].title;
  nowArtist.textContent = songs[index].artist;
  coverImg.src = songs[index].cover;
  playerBg.style.backgroundImage = `url(${songs[index].bg})`;
  downloadBtn.href = songs[index].src;
  updateActive();
}

// ------------------- Play / Pause -------------------
function playSong() {
  audio.play();
  isPlaying = true;
  playBtn.classList.replace("fa-play", "fa-pause");
}

function pauseSong() {
  audio.pause();
  isPlaying = false;
  playBtn.classList.replace("fa-pause", "fa-play");
}

playBtn.addEventListener("click", () => {
  isPlaying ? pauseSong() : playSong();
});

// ------------------- Next / Prev -------------------
function nextSong() {
  if (isShuffle) {
    currentIndex = Math.floor(Math.random() * songs.length);
  } else {
    currentIndex = (currentIndex + 1) % songs.length;
  }
  loadSong(currentIndex);
  playSong();
}

function prevSong() {
  currentIndex = (currentIndex - 1 + songs.length) % songs.length;
  loadSong(currentIndex);
  playSong();
}

nextBtn.addEventListener("click", nextSong);
prevBtn.addEventListener("click", prevSong);

// ------------------- Loop / Shuffle -------------------
loopBtn.addEventListener("click", () => {
  isLoop = !isLoop;
  loopBtn.style.color = isLoop ? "#2196f3" : "white";
});

shuffleBtn.addEventListener("click", () => {
  isShuffle = !isShuffle;
  shuffleBtn.style.color = isShuffle ? "#2196f3" : "white";
});

// ------------------- Audio Events -------------------
audio.addEventListener("ended", () => {
  if (isLoop) {
    playSong();
  } else {
    nextSong();
  }
});

audio.addEventListener("timeupdate", () => {
  progress.value = (audio.currentTime / audio.duration) * 100 || 0;
});

progress.addEventListener("input", () => {
  audio.currentTime = (progress.value / 100) * audio.duration;
});

// ------------------- Active Song Highlight -------------------
function updateActive() {
  document.querySelectorAll(".song").forEach((el, i) => {
    el.classList.toggle("active", i === currentIndex);
  });
}

// ------------------- Player Slide -------------------
function openPlayer() {
  player.classList.add("show");
}

closePlayer.addEventListener("click", () => {
  player.classList.remove("show");
});