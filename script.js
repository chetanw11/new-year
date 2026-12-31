(() => {
  const pageShell = document.getElementById('pageShell');
  const openButton = document.getElementById('openButton');
  const letterNote = document.getElementById('letterNote');
  const tapHint = document.getElementById('tapHint');
  const musicButton = document.getElementById('musicButton');
  const musicLabel = musicButton.querySelector('.music-label');

  // Optional per-friend greeting: append ?to=Ananya (or another name) to the link.
  const recipientName = document.getElementById('recipientName');
  const requestedName = new URLSearchParams(window.location.search).get('to');
  if (requestedName && recipientName) {
    const safeName = requestedName.replace(/[\u0000-\u001f\u007f]/g, '').replace(/\s+/g, ' ').trim().slice(0, 40);
    if (safeName) recipientName.textContent = safeName;
  }

  let isOpened = false;
  let audioContext = null;
  let masterGain = null;
  let musicTimer = null;
  let musicStep = 0;

  let openTransition = null;

  async function openEnvelope() {
    isOpened = true;
    pageShell.classList.add('is-opening');
    pageShell.classList.remove('is-closing');
    openButton.setAttribute('aria-expanded', 'true');
    openButton.setAttribute('aria-label', 'Close your New Year envelope');
    if (tapHint) tapHint.textContent = 'Tap the envelope again to close your note';

    // The envelope tap is a real user gesture, so mobile browsers permit audio here.
    await startMusic();

    window.clearTimeout(openTransition);
    openTransition = window.setTimeout(() => {
      if (!isOpened) return;
      letterNote.hidden = false;
      letterNote.setAttribute('aria-hidden', 'false');
      requestAnimationFrame(() => {
        if (!isOpened) return;
        letterNote.classList.add('visible');
        pageShell.classList.add('is-open');
      });
    }, 590);
  }

  async function closeEnvelope() {
    isOpened = false;
    window.clearTimeout(openTransition);
    pageShell.classList.remove('is-opening', 'is-open');
    pageShell.classList.add('is-closing');
    letterNote.classList.remove('visible');
    letterNote.setAttribute('aria-hidden', 'true');
    openButton.setAttribute('aria-expanded', 'false');
    openButton.setAttribute('aria-label', 'Open your New Year envelope');
    if (tapHint) tapHint.textContent = 'Tap the envelope to open your note';
    await stopMusic();
    window.setTimeout(() => {
      if (!isOpened) {
        letterNote.hidden = true;
        pageShell.classList.remove('is-closing');
      }
    }, 520);
  }

  openButton.addEventListener('click', () => {
    if (isOpened) closeEnvelope();
    else openEnvelope();
  });

  const melody = [
    659.25, 783.99, 880.00, 783.99, 659.25, 587.33, 523.25, 587.33,
    659.25, 783.99, 1046.50, 987.77, 880.00, 783.99, 659.25, 587.33
  ];
  const bass = [130.81, 174.61, 196.00, 130.81];
  const chords = [
    [261.63, 329.63, 392.00],
    [349.23, 440.00, 523.25],
    [392.00, 493.88, 587.33],
    [261.63, 329.63, 392.00]
  ];
  const stepMs = 360;

  function tone(frequency, startAt, duration, volume, wave = 'sine') {
    if (!audioContext || !masterGain) return;
    const oscillator = audioContext.createOscillator();
    const envelope = audioContext.createGain();
    oscillator.type = wave;
    oscillator.frequency.setValueAtTime(frequency, startAt);
    envelope.gain.setValueAtTime(0.0001, startAt);
    envelope.gain.exponentialRampToValueAtTime(Math.max(volume, 0.0002), startAt + 0.035);
    envelope.gain.exponentialRampToValueAtTime(0.0001, startAt + duration);
    oscillator.connect(envelope);
    envelope.connect(masterGain);
    oscillator.start(startAt);
    oscillator.stop(startAt + duration + 0.04);
  }

  function playStep() {
    if (!audioContext || audioContext.state !== 'running') return;
    const now = audioContext.currentTime + 0.025;
    const note = melody[musicStep % melody.length];
    if (note > 0) {
      tone(note, now, 0.29, 0.085, 'sine');
      tone(note * 2, now, 0.16, 0.018, 'sine');
    }
    if (musicStep % 4 === 0) {
      const chord = chords[Math.floor(musicStep / 4) % chords.length];
      chord.forEach((frequency, index) => tone(frequency, now, 1.25, index === 0 ? 0.018 : 0.012, 'triangle'));
      tone(bass[Math.floor(musicStep / 4) % bass.length], now, 0.9, 0.028, 'sine');
    }
    musicStep = (musicStep + 1) % melody.length;
  }

  async function startMusic() {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) {
      musicLabel.textContent = 'Music unavailable';
      musicButton.disabled = true;
      return;
    }
    try {
      if (audioContext && audioContext.state !== 'closed') {
        await audioContext.resume();
        if (musicTimer === null) {
          playStep();
          musicTimer = window.setInterval(playStep, stepMs);
        }
        musicButton.setAttribute('aria-pressed', 'true');
        musicButton.setAttribute('aria-label', 'Pause the New Year music');
        musicLabel.textContent = 'Music on';
        return;
      }
      audioContext = new AudioContextClass();
      await audioContext.resume();
      masterGain = audioContext.createGain();
      masterGain.gain.setValueAtTime(0.42, audioContext.currentTime);
      masterGain.connect(audioContext.destination);
      musicStep = 0;
      playStep();
      musicTimer = window.setInterval(playStep, stepMs);
      musicButton.setAttribute('aria-pressed', 'true');
      musicButton.setAttribute('aria-label', 'Pause the New Year music');
      musicLabel.textContent = 'Music on';
    } catch (error) {
      musicLabel.textContent = 'Tap to retry';
      musicButton.setAttribute('aria-pressed', 'false');
    }
  }

  async function stopMusic() {
    if (musicTimer !== null) {
      window.clearInterval(musicTimer);
      musicTimer = null;
    }
    musicButton.setAttribute('aria-pressed', 'false');
    musicButton.setAttribute('aria-label', 'Play the New Year music');
    musicLabel.textContent = 'Play music';
    if (audioContext) {
      try { await audioContext.close(); } catch (_) { /* Audio may already be closed. */ }
    }
    audioContext = null;
    masterGain = null;
  }

  musicButton.addEventListener('click', () => {
    if (musicTimer !== null) stopMusic();
    else startMusic();
  });

  document.addEventListener('visibilitychange', () => {
    if (document.hidden && musicTimer !== null) stopMusic();
  });
})();
