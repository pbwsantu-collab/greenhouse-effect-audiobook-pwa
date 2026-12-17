const tracks = {
  linebyline: [
    { id: 'lb1', title: 'Part 1 • Lines 1–4', desc: 'Warming trend, Grain belts, Dust bowls, Greenland', file: 'audio/LineByLine_Part1_Lines1to4.mp3' },
    { id: 'lb2', title: 'Part 2 • Lines 5–9', desc: 'Aid, Poverty, Suburbs → Farms, No cars', file: 'audio/LineByLine_Part2_Lines5to9.mp3' },
    { id: 'lb3', title: 'Part 3 • Lines 10–15', desc: 'Trollies, Nut trees, Tax base, Civic duty', file: 'audio/LineByLine_Part3_Lines10to15.mp3' },
    { id: 'lb4', title: 'Part 4 • Lines 16–20', desc: 'Rome, Sheep, Forum, Carthages', file: 'audio/LineByLine_Part4_Lines16to20.mp3' },
    { id: 'lb5', title: 'Part 5 • Lines 21–End', desc: 'Korean armadas, Beach band, Arctic hits', file: 'audio/LineByLine_Part5_Lines21to28.mp3' }
  ],
  overview: [
    { id: 'ov1', title: 'কবি পরিচিতি + সম্পূর্ণ বাংলা অর্থ', desc: 'Author introduction and full poem meaning', file: 'audio/Greenhouse_Effect_Part1_Author_and_Meaning.mp3' }
  ],
  analysis: [
    { id: 'an1', title: 'Imagery • Symbols • Style', desc: 'চিত্রকল্প, প্রতীক ও শৈলী', file: 'audio/Greenhouse_Effect_Part2_Imagery_Symbols_Style.mp3' }
  ],
  qa: [
    { id: 'qa1', title: 'প্রশ্নোত্তর + সারসংক্ষেপ', desc: 'Short & Long answers + Summary', file: 'audio/Greenhouse_Effect_Part3_QA_and_Summary.mp3' }
  ]
};

let currentPlaylist = [];
let currentIndex = 0;
let isPlaying = false;

const audio = document.getElementById('audio');
const playerBar = document.getElementById('player-bar');
const nowPlaying = document.getElementById('now-playing');
const btnPlay = document.getElementById('btn-play');
const btnPrev = document.getElementById('btn-prev');
const btnNext = document.getElementById('btn-next');
const progress = document.getElementById('progress');
const currentTimeEl = document.getElementById('current-time');
const durationEl = document.getElementById('duration');

document.querySelectorAll('.tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
    tab.classList.add('active');
    document.getElementById(tab.dataset.tab).classList.add('active');
  });
});

function renderList(containerId, list) {
  const container = document.getElementById(containerId);
  container.innerHTML = '';
  list.forEach((track, idx) => {
    const item = document.createElement('div');
    item.className = 'audio-item';
    item.dataset.id = track.id;
    item.innerHTML = `
      <div class="play-icon">▶</div>
      <div class="audio-meta">
        <h4>${track.title}</h4>
        <p>${track.desc}</p>
      </div>
    `;
    item.addEventListener('click', () => playTrack(list, idx));
    container.appendChild(item);
  });
}

renderList('linebyline-list', tracks.linebyline);
renderList('overview-list', tracks.overview);
renderList('analysis-list', tracks.analysis);
renderList('qa-list', tracks.qa);

function playTrack(playlist, index) {
  currentPlaylist = playlist;
  currentIndex = index;
  const track = playlist[index];
  
  audio.src = track.file;
  audio.play();
  isPlaying = true;
  updateUI();
  playerBar.classList.remove('hidden');
  nowPlaying.textContent = track.title;
  
  document.querySelectorAll('.audio-item').forEach(el => el.classList.remove('playing'));
  document.querySelector(`.audio-item[data-id="${track.id}"]`)?.classList.add('playing');
}

function updateUI() {
  btnPlay.textContent = isPlaying ? '⏸' : '▶️';
}

btnPlay.addEventListener('click', () => {
  if (!audio.src) return;
  if (isPlaying) {
    audio.pause();
    isPlaying = false;
  } else {
    audio.play();
    isPlaying = true;
  }
  updateUI();
});

btnPrev.addEventListener('click', () => {
  if (currentIndex > 0) playTrack(currentPlaylist, currentIndex - 1);
});

btnNext.addEventListener('click', () => {
  if (currentIndex < currentPlaylist.length - 1) playTrack(currentPlaylist, currentIndex + 1);
});

audio.addEventListener('timeupdate', () => {
  if (audio.duration) {
    progress.value = (audio.currentTime / audio.duration) * 100;
    currentTimeEl.textContent = formatTime(audio.currentTime);
    durationEl.textContent = formatTime(audio.duration);
  }
});

progress.addEventListener('input', () => {
  if (audio.duration) {
    audio.currentTime = (progress.value / 100) * audio.duration;
  }
});

audio.addEventListener('ended', () => {
  if (currentIndex < currentPlaylist.length - 1) {
    playTrack(currentPlaylist, currentIndex + 1);
  } else {
    isPlaying = false;
    updateUI();
  }
});

function formatTime(sec) {
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s.toString().padStart(2, '0')}`;
}

let deferredPrompt;
const installBtn = document.getElementById('install-btn');

window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredPrompt = e;
  installBtn.classList.remove('hidden');
});

installBtn.addEventListener('click', async () => {
  if (!deferredPrompt) return;
  deferredPrompt.prompt();
  const { outcome } = await deferredPrompt.userChoice;
  if (outcome === 'accepted') {
    installBtn.classList.add('hidden');
  }
  deferredPrompt = null;
});

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('sw.js')
      .then(reg => console.log('SW registered', reg.scope))
      .catch(err => console.log('SW failed', err));
  });
}