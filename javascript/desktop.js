// Select all desktop icons and add click listeners
document.querySelectorAll('.desktop-icon').forEach(icon => {
  icon.addEventListener('click', () => {
    // Get the window ID from the data attribute
    const winId = icon.getAttribute('data-window');
    const container = document.getElementById('window-container');

    // Build the correct path for each window type
    let filePath = '';

    if (winId === 'notepad') {
      filePath = 'desktop-icons/notepad-about/notepad.html';
    } else if (winId === 'add-project') {
      filePath = 'desktop-icons/add-project/add-project.html';
    }

    // Check if the window already exists in the DOM
    if (!document.getElementById(winId) && filePath) {
      // If not, fetch the HTML and insert it
      fetch(filePath)
        .then(res => res.text())
        .then(html => {
          // Inject the fetched HTML into the window container
          container.insertAdjacentHTML('beforeend', html);

          // Now the HTML is in the DOM — get the new window by ID
          const win = document.getElementById(winId);

          // Ensure the element exists before using it
          if (win) {
            win.style.display = 'block';
            setupWindowEvents(winId); // Setup close button & draggable
          } else {
            console.warn(`No element with ID "${winId}" found.`);
          }
        })
        .catch(err => console.error(`Failed to fetch ${filePath}:`, err));
    } else {
      // If the window already exists, just show and bring it to front
      const win = document.getElementById(winId);
      if (win) {
        win.style.display = 'block';
        win.style.zIndex = Date.now(); // bring to front
      }
    }
  });
});

// Function to set up close button and drag behavior
function setupWindowEvents(winId) {
  const win = document.getElementById(winId);

  if (!win) return;

  // Close button logic
  win.querySelector('.btn-close')?.addEventListener('click', () => {
    win.style.display = 'none';
  });

  // Make the window draggable
  const dragHandle = win.querySelector('[data-drag-handle]');
if (dragHandle) {
  makeWindowDraggable(win, dragHandle);
} else {
  console.warn(`No drag handle found for window "${winId}"`);
}

  console.log('Setup complete for window:', winId);
}
