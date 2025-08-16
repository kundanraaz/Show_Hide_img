const toggleText = document.getElementById('toggleText');
const imageContainer = document.getElementById('imageContainer');
const closeBtn = document.getElementById('closeBtn');

// Show image and change text
toggleText.addEventListener('click', () => {
  imageContainer.style.display = 'flex';
  toggleText.innerHTML = 'Jai Hind'; // Changed to innerHTML
});

// Hide image and revert text
closeBtn.addEventListener('click', () => {
  imageContainer.style.display = 'none';
  toggleText.innerHTML = 'Show image'; // Changed to innerHTML
});
