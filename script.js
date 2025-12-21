// =====================
// Fade-in Animations
// =====================
const fadeElements = document.querySelectorAll('.fade-in, .service-card');

const fadeObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.3 });

fadeElements.forEach(el => fadeObserver.observe(el));

// =====================
// Navbar Active Link Highlight
// =====================
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-link");

window.addEventListener("scroll", () => {
  let current = "";
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 150;
    if (window.scrollY >= sectionTop) current = section.getAttribute("id");
  });

  navLinks.forEach(link => {
    link.classList.remove("active");
    if (link.getAttribute("href") === "#" + current) {
      link.classList.add("active");
    }
  });
});

// =====================
// Smooth Scroll for Navbar
// =====================
navLinks.forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    const target = document.querySelector(link.getAttribute('href'));
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  });
});

// =====================
// Modal Popup for "Book Now"
// =====================
const modal = document.getElementById('orderModal');
const closeBtn = document.querySelector('.close-btn');
const serviceButtons = document.querySelectorAll('.service-btn');
const serviceSelect = document.getElementById('service');

serviceButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    const h3Text = btn.closest('.service-card').querySelector('h3').innerText;
    let value = "";

    switch(h3Text) {
      case "C++ Assignment / Project Assistance":
        value = "cpp";
        break;
      case "Mobile-Friendly Website Fixes":
        value = "mobile";
        break;
      case "Personal Branding Website":
        value = "branding";
        break;
      case "Small Business Website":
        value = "business";
        break;
      case "Remote Tech Support":
        value = "techsupport";
        break;
      case "Programming Helper":
        value = "programming";
        break;
    }

    serviceSelect.value = value;
    modal.style.display = 'block';
  });
});


// Close modal
closeBtn.addEventListener('click', () => modal.style.display = 'none');

// Close modal on outside click
window.addEventListener('click', e => {
  if (e.target === modal) modal.style.display = 'none';
});

// Close modal on Escape key
window.addEventListener('keydown', e => {
  if (e.key === 'Escape') modal.style.display = 'none';
});

// =====================
// Handle Modal Form Submission
// =====================
const orderForm = document.getElementById('orderForm');
orderForm.addEventListener('submit', e => {
  e.preventDefault();
  alert('Thank you! Your order has been submitted.');
  modal.style.display = 'none';
  orderForm.reset();
});


