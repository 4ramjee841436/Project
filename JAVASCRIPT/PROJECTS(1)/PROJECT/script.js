// script.js — Cleaned and fixed Simon Says game logic
(() => {
  const pads = {
    green: document.getElementById('green'),
    red: document.getElementById('red'),
    yellow: document.getElementById('yellow'),
    blue: document.getElementById('blue')
  };
  const startBtn = document.getElementById('start');
  const strictBtn = document.getElementById('strict');
  const scoreEl = document.getElementById('score');

  let sequence = [];
  let playerIndex = 0;
  let acceptingInput = false;
  let strictMode = false;
  let roundTimeout = null;

  // WebAudio setup for tones
  const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  const freqs = { green: 329.63, red: 261.63, yellow: 220.00, blue: 196.00 };

  function playTone(color, duration = 500) {
    const o = audioCtx.createOscillator();
    const g = audioCtx.createGain();
    o.type = 'sine';
    o.frequency.value = freqs[color];
    g.gain.setValueAtTime(0.0001, audioCtx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.25, audioCtx.currentTime + 0.02);
    o.connect(g); g.connect(audioCtx.destination);
    o.start();
    setTimeout(() => {
      g.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.02);
      setTimeout(() => o.stop(), 30);
    }, duration - 30);
  }

  function flashPad(color, duration = 500) {
    const el = pads[color];
    el.style.filter = 'brightness(1.18)';
    playTone(color, duration);
    setTimeout(() => {
      el.style.filter = '';
    }, duration);
  }

  function updateScore() {
    scoreEl.textContent = sequence.length;
  }

  function nextRound() {
    acceptingInput = false;
    playerIndex = 0;
    const colors = Object.keys(pads);
    sequence.push(colors[Math.floor(Math.random() * colors.length)]);
    updateScore();
    playSequence();
  }

  function playSequence() {
    let i = 0;
    clearTimeout(roundTimeout);
    const step = () => {
      if (i >= sequence.length) {
        acceptingInput = true;
        return;
      }
      flashPad(sequence[i], 600);
      i++;
      roundTimeout = setTimeout(step, 700);
    };
    step();
  }

  function wrongAnswer() {
    acceptingInput = false;
    const o = audioCtx.createOscillator();
    const g = audioCtx.createGain();
    o.type = 'sawtooth';
    o.frequency.value = 120;
    g.gain.value = 0.15;
    o.connect(g); g.connect(audioCtx.destination);
    o.start();
    setTimeout(() => { o.stop(); }, 300);

    if (strictMode) {
      sequence = [];
      setTimeout(nextRound, 800);
    } else {
      setTimeout(playSequence, 800);
    }
  }

  function handlePlayerInput(color) {
    if (!acceptingInput) return;
    flashPad(color, 300);
    if (color === sequence[playerIndex]) {
      playerIndex++;
      if (playerIndex === sequence.length) {
        acceptingInput = false;
        setTimeout(nextRound, 700);
      }
    } else {
      wrongAnswer();
    }
  }

  // attach events
  Object.keys(pads).forEach(color => {
    pads[color].addEventListener('click', () => handlePlayerInput(color));
  });

  document.addEventListener('keydown', (e) => {
    const key = e.key.toLowerCase();
    const map = { a: 'green', b: 'red', c: 'yellow', d: 'blue' };
    if (map[key]) handlePlayerInput(map[key]);
  });

  startBtn.addEventListener('click', () => {
    audioCtx.resume();
    sequence = [];
    playerIndex = 0;
    acceptingInput = false;
    nextRound();
  });

  strictBtn.addEventListener('click', () => {
    strictMode = !strictMode;
    strictBtn.textContent = `Strict: ${strictMode ? 'On' : 'Off'}`;
  });
})();
