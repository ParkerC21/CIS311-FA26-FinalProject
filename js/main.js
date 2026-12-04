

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

// Testimonials carousel
const testimonials = [
  {
    text: '"I had the wild blueberry at my friend\'s house and love them."',
    author: 'JULIA, NC'
  },
  {
    text: '"I was introduced to your Blueberry waffles during cover when Dare County school gave out free breakfast to all kids. They are truly amazing"',
    author: 'KITTY, NC'
  },
  {
    text: '"My family really loves it. We usually get it from grab and go meal from school. And that\'s not enough because it was so so good. Really want to try another flavor. Thank you."',
    author: 'GRACE, CA'
  },
  {
    text: '"Your wild blueberry waffles are delicious!"',
    author: 'DIANE, IL'
  }
];

let currentTestimonial = 0;

function showTestimonial(index) {
  if (index >= testimonials.length) {
    currentTestimonial = 0;
  } else if (index < 0) {
    currentTestimonial = testimonials.length - 1;
  } else {
    currentTestimonial = index;
  }

  const testimonial = testimonials[currentTestimonial];
  document.getElementById('testimonial-text').textContent = testimonial.text;
  document.getElementById('testimonial-author').textContent = testimonial.author;

  // Update active dot
  document.querySelectorAll('.testimonial-dot').forEach(dot => {
    dot.classList.remove('bg-orange', 'active');
    dot.classList.add('bg-orange/40');
  });
  document.querySelector(`[data-index="${currentTestimonial}"]`).classList.add('bg-orange', 'active');
}

// Add click handlers to dots
document.querySelectorAll('.testimonial-dot').forEach(dot => {
  dot.addEventListener('click', function() {
    showTestimonial(parseInt(this.dataset.index));
  });
});

// Add click handlers to arrow buttons
document.getElementById('prev-testimonial').addEventListener('click', function() {
  showTestimonial(currentTestimonial - 1);
});

document.getElementById('next-testimonial').addEventListener('click', function() {
  showTestimonial(currentTestimonial + 1);
});