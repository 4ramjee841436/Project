const audio = document.getElementById('audio');
const fileInput = document.getElementById('file-input');
const playlistEl = document.getElementById('playlist');
const playBtn = document.getElementById('play');
const prevBtn = document.getElementById('prev');
const nextBtn = document.getElementById('next');
const progress = document.getElementById('progress');
const currentEl = document.getElementById('current');
const durationEl = document.getElementById('duration');
const nowPlaying = document.getElementById('now-playing');
const volume = document.getElementById('volume');
const dropzone = document.getElementById('dropzone');
const clearBtn = document.getElementById('clear-list');

let tracks = []; // {name, file, url}
let current = -1;
let isPlaying = false;

// helpers
function formatTime(sec){
  if(isNaN(sec)) return '0:00';
  const m = Math.floor(sec/60);
  const s = Math.floor(sec%60).toString().padStart(2,'0');
  return `${m}:${s}`;
}

function renderPlaylist(){
  playlistEl.innerHTML = tracks.map((t,i)=>`
    <li data-i="${i}" class="${i===current?'active':''}">
      <div class="track-meta">
        <div><strong>${escapeHtml(t.name)}</strong></div>
        <div style="color:var(--muted);font-size:13px">${t.file.type || 'local file'}</div>
      </div>
      <div class="track-actions">
        <button title="Play" onclick="playIndex(${i})">►</button>
        <button title="Remove" onclick="removeIndex(${i})">✖</button>
      </div>
    </li>
  `).join('');
}

function escapeHtml(s){ return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }

function addFiles(fileList){
  const arr = Array.from(fileList);
  arr.forEach(f=>{
    const url = URL.createObjectURL(f);
    tracks.push({name:f.name, file:f, url});
  });
  if(current===-1 && tracks.length>0) current = 0;
  renderPlaylist();
  saveState();
}

function playIndex(i){
  if(i<0 || i>=tracks.length) return;
  current = i;
  const t = tracks[current];
  audio.src = t.url;
  audio.load();
  audio.play();
  isPlaying = true;
  updateUI();
}

function removeIndex(i){
  if(i<0 || i>=tracks.length) return;
  const t = tracks.splice(i,1)[0];
  // revoke object URL
  try{ URL.revokeObjectURL(t.url); } catch(e){}
  if(current===i) { audio.pause(); audio.src=''; isPlaying=false; current=-1; }
  if(tracks.length>0 && current===-1) current=0;
  renderPlaylist();
  updateUI();
  saveState();
}

function playPause(){
  if(!audio.src){
    if(tracks.length>0) playIndex(0);
    return;
  }
  if(audio.paused){
    audio.play(); isPlaying=true;
  } else {
    audio.pause(); isPlaying=false;
  }
  updateUI();
}

function updateUI(){
  playBtn.textContent = audio.paused ? '►' : '⏸';
  nowPlaying.textContent = tracks[current]? tracks[current].name : 'No track selected';
  renderPlaylist();
}

function nextTrack(){
  if(tracks.length===0) return;
  current = (current+1) % tracks.length;
  playIndex(current);
}

function prevTrack(){
  if(tracks.length===0) return;
  current = (current-1 + tracks.length) % tracks.length;
  playIndex(current);
}

// events
fileInput.addEventListener('change', (e)=> { addFiles(e.target.files); fileInput.value=''; });
playBtn.addEventListener('click', playPause);
nextBtn.addEventListener('click', nextTrack);
prevBtn.addEventListener('click', prevTrack);
volume.addEventListener('input', ()=> { audio.volume = Number(volume.value); });

audio.addEventListener('timeupdate', ()=>{
  const pct = (audio.currentTime / audio.duration) * 100 || 0;
  progress.value = pct;
  currentEl.textContent = formatTime(audio.currentTime);
  durationEl.textContent = formatTime(audio.duration);
});
progress.addEventListener('input', ()=>{
  if(!audio.duration) return;
  const t = (progress.value/100) * audio.duration;
  audio.currentTime = t;
});

// autoplay next
audio.addEventListener('ended', ()=> { nextTrack(); });

// drag & drop
['dragenter','dragover'].forEach(ev=>{
  dropzone.addEventListener(ev, (e)=>{ e.preventDefault(); dropzone.classList.add('hover'); });
});
['dragleave','drop'].forEach(ev=>{
  dropzone.addEventListener(ev, (e)=>{ e.preventDefault(); dropzone.classList.remove('hover'); });
});
dropzone.addEventListener('drop', (e)=>{
  const dt = e.dataTransfer;
  if(dt && dt.files && dt.files.length) addFiles(dt.files);
});

// playlist click (play on click)
playlistEl.addEventListener('click', (e)=>{
  const li = e.target.closest('li');
  if(!li) return;
  const idx = Number(li.dataset.i);
  playIndex(idx);
});

// clear
clearBtn.addEventListener('click', ()=>{
  tracks.forEach(t=>{ try{ URL.revokeObjectURL(t.url); } catch(e){} });
  tracks = [];
  audio.pause(); audio.src=''; current=-1; renderPlaylist(); updateUI(); saveState();
});

// persistence (optional) - stores file names only (can't store blobs); we keep last session's filenames as hints
function saveState(){
  const names = tracks.map(t=>t.name);
  try{ localStorage.setItem('mini_player_names', JSON.stringify(names)); } catch(e){}
}
function loadState(){
  try{
    const names = JSON.parse(localStorage.getItem('mini_player_names')||'[]');
    if(names.length) {
      // show placeholder entries prompting user to re-add files
      tracks = names.map((n,i)=>({name:n, file:null, url:''}));
      current = -1;
      renderPlaylist();
    }
  }catch(e){}
}
window.addEventListener('DOMContentLoaded', ()=>{ loadState(); updateUI(); });
