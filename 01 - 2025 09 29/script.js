document.addEventListener('DOMContentLoaded', () => {

    // --- FUNGSI DARK/LIGHT MODE ---
    const themeToggle = document.getElementById('theme-toggle');
    const htmlElement = document.documentElement;

    const savedTheme = localStorage.getItem('theme') || 'light';
    htmlElement.setAttribute('data-theme', savedTheme);
    themeToggle.textContent = savedTheme === 'dark' ? 'Light Mode' : 'Dark Mode';

    themeToggle.addEventListener('click', () => {
        const currentTheme = htmlElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        
        htmlElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        themeToggle.textContent = newTheme === 'dark' ? 'Light Mode' : 'Dark Mode';
    });

    // --- FUNGSI CARD INTERAKTIF ---
    const clickableCards = document.querySelectorAll('.card.clickable');

    clickableCards.forEach(card => {
        card.addEventListener('click', () => {
            card.classList.toggle('is-flipped');
        });
    });

    // --- UPDATED: FUNGSI ANIMASI BARU SAAT SCROLL (INTERSECTION OBSERVER) ---
    const animatedSections = document.querySelectorAll('.fade-in-section');

    const observerOptions = {
        root: null, // Menggunakan viewport sebagai root
        rootMargin: '0px',
        threshold: 0.15 // Memicu animasi saat 15% elemen terlihat
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            // Jika elemen masuk ke dalam viewport
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Berhenti mengamati elemen ini setelah animasi berjalan
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Memberitahu observer untuk mengamati setiap section
    animatedSections.forEach(section => {
        observer.observe(section);
    });

});