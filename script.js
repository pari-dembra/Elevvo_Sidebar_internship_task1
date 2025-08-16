const sidebar = document.getElementById('sidebar');
const toggleBtn = document.getElementById('toggleBtn');

toggleBtn.addEventListener('click', () => {
    sidebar.classList.toggle('closed');
});

// Optional: Close sidebar on link click for mobile
const links = document.querySelectorAll('.sidebar-links a');
links.forEach(link => {
    link.addEventListener('click', () => {
        if (window.innerWidth <= 600) {
            sidebar.classList.add('closed');
        }
    });
}); 