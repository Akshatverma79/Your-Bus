// Dark mode toggle
const toggle = document.getElementById('darkToggle');
if (toggle) {
  toggle.onclick = () => {
    document.body.classList.toggle("dark-mode");
    localStorage.setItem("dark", document.body.classList.contains("dark-mode"));
  };
}

// Persist dark mode
window.onload = () => {
  if (localStorage.getItem("dark") === "true") {
    document.body.classList.add("dark-mode");
  }
};
// JavaScript for page transitions
document.addEventListener("DOMContentLoaded", () => {
  const body = document.querySelector('body');
  const pages = document.querySelectorAll('.page');
  
  // Initially hide all pages and apply the fade-in effect to the active page
  pages.forEach((page) => {
    page.classList.remove('active');
    page.classList.remove('fade-in');
  });
  
  // Fade in the active page when loaded
  const currentPage = window.location.pathname.split('/').pop().replace('.html', '') || 'index';
  const activePage = document.querySelector(`.${currentPage}`);
  
  activePage.classList.add('active', 'fade-in');
  
  
  // Dark Mode Toggle
  const darkToggle = document.getElementById('darkToggle');
  darkToggle.addEventListener('click', () => {
    body.classList.toggle('dark-mode');
    localStorage.setItem('dark-mode', body.classList.contains('dark-mode'));
  });
  
  // Set dark mode based on previous preference
  if (localStorage.getItem('dark-mode') === 'true') {
    body.classList.add('dark-mode');
  }
});
// Smooth page transition on link click
const links = document.querySelectorAll('a');
links.forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();  // Prevent default page reload
    const target = e.target.getAttribute('href');

    // Add fade-out transition for the current page
    document.body.classList.add('fade-out');
    setTimeout(() => {
      window.location.href = target;  // Navigate to the new page after transition
    }, 500);
  });
});
// Show the loader until everything is fully loaded
window.addEventListener('load', () => {
  const loader = document.getElementById('loader');
  loader.classList.add('hidden');
});
let map, marker;

function trackBus() {
  const busId = document.getElementById('busNumber').value;
  fetch(`http://127.0.0.1:8000/track/${busId}`)
    .then(res => res.json())
    .then(data => {
      if (data.error) {
        alert(data.error);
        return;
      }

      const { lat, lon } = data;

      if (!map) {
        map = L.map('map').setView([lat, lon], 14);
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png').addTo(map);
        marker = L.marker([lat, lon]).addTo(map).bindPopup(`Bus ${busId}`).openPopup();
      } else {
        marker.setLatLng([lat, lon]).update();
        map.setView([lat, lon], 14);
      }
    });
}
