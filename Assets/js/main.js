const sidebar = document.getElementById('sidebar');
const hamburgerBtn = document.getElementById('hamburger-btn');

hamburgerBtn.addEventListener('click', () => {
    if (window.innerWidth > 768) {
        // Desktop toggle
        sidebar.classList.toggle('closed');
    } else {
        // Mobile toggle
        sidebar.classList.toggle('open');
    }
});
