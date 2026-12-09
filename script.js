const cover = document.querySelector('#open-invitation');
const invitation = document.querySelector('#invitation');

if (cover && invitation) {
  const desktop = window.matchMedia('(min-width: 760px)');

  if (desktop.matches) {
    invitation.hidden = false;
    invitation.setAttribute('aria-hidden', 'false');
    invitation.classList.add('is-revealing');
  }

  cover.addEventListener('click', () => {
    if (cover.classList.contains('is-opening')) return;

    cover.classList.add('is-opening');
    invitation.hidden = false;
    invitation.setAttribute('aria-hidden', 'false');
    invitation.classList.add('is-revealing');

    window.setTimeout(() => {
      cover.hidden = true;
      invitation.focus({ preventScroll: true });
    }, 850);
  });
}
