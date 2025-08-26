document.querySelectorAll('.desktop-icon').forEach(icon => {
  icon.addEventListener('dblclick', () => {
    const winId = icon.getAttribute('data-window');
    const container = document.getElementById('window-container');

    if (!document.getElementById(winId)) {
      fetch(`desktop icons/${winId}-about/${winId}.html`)
        .then(res => res.text())
        .then(html => {
          container.insertAdjacentHTML('beforeend', html);
          document.getElementById(winId).style.display = 'block'; // 
          setupWindowEvents(winId);
        });
    } else {
      const win = document.getElementById(winId);
      win.style.display = 'block';
      win.style.zIndex = Date.now(); // bring to front
    }
  });
});

function setupWindowEvents(winId) {
  const win = document.getElementById(winId);

  // Close button
  win.querySelector('.btn-close')?.addEventListener('click', () => {
    win.style.display = 'none';
  });

  // Make it draggable
  makeWindowDraggable(win, win.querySelector('.header-background'));
}

console.log("Trying to make draggable:", win, win.querySelector('.header-background'));


