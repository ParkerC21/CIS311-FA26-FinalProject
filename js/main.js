

const year = document.querySelector('[data-year]');
if (year) year.textContent = new Date().getFullYear();

function changeImage(button) {
  const mainImage = document.getElementById('main-image');
  const img = button.querySelector('img');
  
  // Update main image - replace thumb with full image path
  const fullImagePath = img.src.replace('-thumb', '');
  mainImage.src = fullImagePath;
  
  // Update active thumbnail border
  document.querySelectorAll('.gallery-thumb').forEach(thumb => {
    thumb.classList.remove('border-blue-500');
    thumb.classList.add('border-gray-300');
  });
  button.classList.remove('border-gray-300');
  button.classList.add('border-blue-500');
}