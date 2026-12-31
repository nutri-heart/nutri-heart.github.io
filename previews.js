const previewLinks = document.querySelectorAll('[data-preview]');

for (const link of previewLinks) {
  const dialog = document.getElementById(link.dataset.preview);

  if (!dialog || typeof dialog.showModal !== 'function') {
    continue;
  }

  const video = dialog.querySelector('video');

  link.addEventListener('click', (event) => {
    if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      return;
    }

    event.preventDefault();
    dialog.showModal();

    if (video) {
      if (!video.hasAttribute('src')) {
        video.src = link.href;
      }

      video.play().catch(() => {
        // The native controls remain available if the browser blocks playback.
      });
    }
  });

  if (video) {
    dialog.addEventListener('close', () => video.pause());
  }
}
