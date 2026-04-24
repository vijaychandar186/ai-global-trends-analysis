export function initInfobar() {
  const infobar     = document.getElementById('infobar');
  const infoTrigger = document.getElementById('infoTrigger');

  function toggleInfobar() {
    const isOpen = infobar.classList.toggle('open');
    infoTrigger.classList.toggle('active', isOpen);
  }

  infoTrigger.addEventListener('click', toggleInfobar);
  document.getElementById('infobar-close').addEventListener('click', toggleInfobar);
  window.addEventListener('keydown', (e) => {
    if (e.key === 'i' && (e.metaKey || e.ctrlKey)) { e.preventDefault(); toggleInfobar(); }
  });
}
