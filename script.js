const toggleBtn = document.getElementById('toggle-btn');


function toggleTheme() {
  document.body.classList.toggle('dark-mode');
}


toggleBtn.addEventListener('click', toggleTheme);

toggleBtn.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault(); 
    toggleTheme();
  }
});
