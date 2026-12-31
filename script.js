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
  const backgroundMusic = document.getElementById('backgroundMusic');
  let musicPlaying = false;
  let openTransition = null;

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

  // HTML audio is more reliable than synthesised Web Audio in iOS Safari
  // and WhatsApp's in-app browser. play() is called from a real tap.
  async function startMusic() {
    if (!backgroundMusic) return;
    try {
      backgroundMusic.volume = 0.55;
      const playRequest = backgroundMusic.play();
      if (playRequest && typeof playRequest.then === 'function') await playRequest;
      musicPlaying = true;
      musicButton.setAttribute('aria-pressed', 'true');
      musicButton.setAttribute('aria-label', 'Pause the New Year music');
      musicLabel.textContent = 'Music on';
    } catch (error) {
      musicPlaying = false;
      musicButton.setAttribute('aria-pressed', 'false');
      musicButton.setAttribute('aria-label', 'Play the New Year music');
      musicLabel.textContent = 'Tap for music';
    }
  }

  function stopMusic() {
    if (!backgroundMusic) return;
    backgroundMusic.pause();
    backgroundMusic.currentTime = 0;
    musicPlaying = false;
    musicButton.setAttribute('aria-pressed', 'false');
    musicButton.setAttribute('aria-label', 'Play the New Year music');
    musicLabel.textContent = 'Play music';
  }

  musicButton.addEventListener('click', () => {
    if (musicPlaying && backgroundMusic && !backgroundMusic.paused) stopMusic();
    else startMusic();
  });

  document.addEventListener('visibilitychange', () => {
    if (document.hidden && musicPlaying) stopMusic();
  });
})();
