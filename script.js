// JAMENDO API BASED MUSIC FETCHER FOR SPOTIFY CLONE

const CLIENT_ID = "938a617e";
const API_ENDPOINT = `https://api.jamendo.com/v3.0/tracks/?client_id=${CLIENT_ID}&format=json&limit=30&audioformat=mp32&imagesize=200`;

let audioList = [];
let currentSongIndex = 0;
let currentAudio = null;
let isRightPanelClosed = false;

// Fetch tracks from Jamendo API
async function fetchJamendoTracks() {
  try {
    const response = await fetch(API_ENDPOINT);
    if (!response.ok) throw new Error("Failed to fetch tracks from Jamendo");

    const { results } = await response.json();
    audioList = results.map(track => ({
      title: track.name.slice(0, 30),
      audio: track.audio,
      image: track.image
    }));

    console.log('Fetched tracks:', audioList);
    
    renderTrackCards();
    renderTrackCardsBig();
    hideRightPanelInitially();
  } catch (err) {
    console.error("Error fetching tracks:", err);
    alert("Error loading music. Please try again later.");
  }
}

// Render small playlist cards
function renderTrackCards() {
  const container = document.querySelector(".miilst");
  container.innerHTML = "";
  audioList.forEach((track, index) => {
    const card = document.createElement("div");
    card.id = index;
    card.className = "card nflex";
    card.innerHTML = `
      <div class="cimg"><img src="${track.image}" alt="img"></div>
      <div class="cdata">
        <div class="di song_name">${track.title}</div>
        <div class="dii">Unknown artist</div>
      </div>
      <div class="playy" onclick="playSong(${index})">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24">
          <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="1.5" />
          <path d="M9.5 11.1998V12.8002C9.5 14.3195 9.5 15.0791 9.95576 15.3862C10.4115 15.6932 11.0348 15.3535 12.2815 14.6741L13.7497 13.8738C15.2499 13.0562 16 12.6474 16 12C16 11.3526 15.2499 10.9438 13.7497 10.1262L12.2815 9.32594C11.0348 8.6465 10.4115 8.30678 9.95576 8.61382C9.5 8.92086 9.5 9.6805 9.5 11.1998Z" fill="currentColor" />
        </svg>
      </div>
    `;
    container.appendChild(card);
  });
}

// Render large playlist cards
function renderTrackCardsBig() {
  const container = document.querySelector(".res");
  container.innerHTML = "";
  audioList.forEach((track, index) => {
    const card = document.createElement("div");
    card.id = `i${index}`;
    card.className = "icard nflex";
    card.innerHTML = `
      <div class="icimg"><img src="${track.image}" alt="img"></div>
      <div class="igren">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24">
          <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="1.5" />
          <path d="M9.5 11.1998V12.8002C9.5 14.3195 9.5 15.0791 9.95576 15.3862C10.4115 15.6932 11.0348 15.3535 12.2815 14.6741L13.7497 13.8738C15.2499 13.0562 16 12.6474 16 12C16 11.3526 15.2499 10.9438 13.7497 10.1262L12.2815 9.32594C11.0348 8.6465 10.4115 8.30678 9.95576 8.61382C9.5 8.92086 9.5 9.6805 9.5 11.1998Z" fill="currentColor" />
        </svg>
      </div>
      <div class="icdata"><div class="idi">${track.title}</div></div>
    `;
    card.addEventListener("click", () => playSong(index));
    container.appendChild(card);
  });
}

// Play a specific song
function playSong(index) {
  if (currentAudio) currentAudio.pause();

  currentSongIndex = index;
  currentAudio = new Audio(audioList[index].audio);
  currentAudio.volume = 0.5;
  currentAudio.play();
  updateUIForPlaying(index);

  currentAudio.addEventListener("ended", playNext);
}

// Play next track
function playNext() {
  const nextIndex = (currentSongIndex + 1) % audioList.length;
  playSong(nextIndex);
}

// Update UI with current song details
function updateUIForPlaying(index) {
  const smallCard = document.getElementById(index);
  if (!smallCard) return;

  document.querySelector(".fi").innerHTML = smallCard.innerHTML;
  document.getElementById("right_title").textContent = audioList[index].title;
  document.querySelector(".soti").textContent = audioList[index].title;
  document.querySelector(".soim").innerHTML = smallCard.querySelector(".cimg").outerHTML;
}

// Remove the right panel initially (optional)
function hideRightPanelInitially() {
  const panel = document.querySelector(".right");
  if (panel) { panel.remove(); isRightPanelClosed = true; }
}

// Initialize
fetchJamendoTracks();
