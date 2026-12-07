export function openLightbox(src: string, caption: string) {
  const dlg = document.getElementById('lightbox') as HTMLDialogElement | null;
  if (!dlg) return;
  dlg.querySelector('img')!.src = src;
  dlg.querySelector('img')!.alt = caption;
  dlg.querySelector('.lightbox__cap')!.textContent = caption;
  dlg.showModal();
}

export function initLightbox() {
  const dlg = document.getElementById('lightbox') as HTMLDialogElement | null;
  dlg?.addEventListener('click', (e) => {
    if (e.target === dlg) dlg.close();
  });
}
