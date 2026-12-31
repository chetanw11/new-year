(() => {
  'use strict';

  const pageShell = document.getElementById('pageShell');
  const openButton = document.getElementById('openButton');
  const letterNote = document.getElementById('letterNote');
  const musicButton = document.getElementById('musicButton');
  const musicLabel = musicButton ? musicButton.querySelector('.music-label') : null;
  const backgroundMusic = document.getElementById('backgroundMusic');

  if (!pageShell || !openButton || !letterNote) return;

  // Personalise the greeting from ?to=Gautmee (safe text only).
  const recipientName = document.getElementById('recipientName');
  const requestedName = new URLSearchParams(window.location.search).get('to');
  if (requestedName && recipientName) {
    const safeName = requestedName.replace(/[\u0000-\u001f\u007f]/g, '').replace(/\s+/g, ' ').trim().slice(0, 40);
    if (safeName) recipientName.textContent = safeName;
  }

  let isOpened = false;
  let revealTimer = null;
  let closeTimer = null;
  let musicPlaying = false;

  function updateMusicButton(playing) {
    musicPlaying = playing;
    if (!musicButton) return;
    musicButton.setAttribute('aria-pressed', String(playing));
    musicButton.setAttribute('aria-label', playing ? 'Pause the music' : 'Play the music');
    if (musicLabel) musicLabel.textContent = playing ? 'Music on' : 'Play music';
  }

  // Call play() directly inside the user's tap handler for iOS Safari permission.
  function startMusicFromTap() {
    if (!backgroundMusic) return;
    backgroundMusic.volume = 0.55;
    const result = backgroundMusic.play();
    if (result && typeof result.then === 'function') {
      result.then(() => updateMusicButton(true)).catch(() => updateMusicButton(false));
    } else {
      updateMusicButton(true);
    }
  }

  function stopMusic() {
    if (backgroundMusic) {
      backgroundMusic.pause();
      try { backgroundMusic.currentTime = 0; } catch (_) {}
    }
    updateMusicButton(false);
  }

  function openEnvelope() {
    isOpened = true;
    window.clearTimeout(revealTimer);
    window.clearTimeout(closeTimer);
    pageShell.classList.remove('is-closing', 'is-open');
    pageShell.classList.add('is-opening');
    openButton.setAttribute('aria-expanded', 'true');
    openButton.setAttribute('aria-label', 'Close your New Year envelope');

    // Don't wait for audio: a slow/rejected audio request must never block the letter.
    startMusicFromTap();

    letterNote.hidden = false;
    letterNote.setAttribute('aria-hidden', 'false');
    letterNote.classList.remove('visible');
    revealTimer = window.setTimeout(() => {
      if (!isOpened) return;
      pageShell.classList.add('is-open');
      requestAnimationFrame(() => {
        if (isOpened) letterNote.classList.add('visible');
      });
    }, 520);
  }

  function closeEnvelope() {
    isOpened = false;
    window.clearTimeout(revealTimer);
    pageShell.classList.remove('is-opening', 'is-open');
    pageShell.classList.add('is-closing');
    letterNote.classList.remove('visible');
    letterNote.setAttribute('aria-hidden', 'true');
    openButton.setAttribute('aria-expanded', 'false');
    openButton.setAttribute('aria-label', 'Open your New Year envelope');
    stopMusic();
    closeTimer = window.setTimeout(() => {
      if (!isOpened) {
        letterNote.hidden = true;
        pageShell.classList.remove('is-closing');
      }
    }, 480);
  }

  openButton.addEventListener('click', () => {
    if (isOpened) closeEnvelope();
    else openEnvelope();
  });

  if (musicButton) {
    musicButton.addEventListener('click', () => {
      if (musicPlaying && backgroundMusic && !backgroundMusic.paused) stopMusic();
      else startMusicFromTap();
    });
  }

  document.addEventListener('visibilitychange', () => {
    if (document.hidden && musicPlaying) stopMusic();
  });
})();
