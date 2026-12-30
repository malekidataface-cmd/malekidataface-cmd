const invitationCard = document.querySelector('#invitationCard');
const musicToggle = document.querySelector('#musicToggle');
const musicLabel = document.querySelector('#musicLabel');
const memorialAudio = document.querySelector('#memorialAudio');

invitationCard.addEventListener('click', () => {
  const open = invitationCard.classList.toggle('is-open');
  invitationCard.setAttribute('aria-expanded', String(open));
  if (open) document.querySelector('#openCopy').focus?.();
});

musicToggle.addEventListener('click', async () => {
  if (memorialAudio.paused) {
    try {
      await memorialAudio.play();
      musicToggle.classList.add('is-playing');
      musicToggle.setAttribute('aria-pressed', 'true');
      musicLabel.textContent = 'موسیقی: روشن';
    } catch {
      musicLabel.textContent = 'موسیقی در دسترس نیست';
    }
  } else {
    memorialAudio.pause();
    musicToggle.classList.remove('is-playing');
    musicToggle.setAttribute('aria-pressed', 'false');
    musicLabel.textContent = 'موسیقی: خاموش';
  }
});

memorialAudio.addEventListener('ended', () => {
  musicToggle.classList.remove('is-playing');
  musicToggle.setAttribute('aria-pressed', 'false');
  musicLabel.textContent = 'موسیقی: خاموش';
});
