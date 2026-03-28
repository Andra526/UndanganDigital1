// Initialize AOS (Animate on Scroll)
AOS.init({ 
    duration: 1500, 
    once: true 
});

const audio = document.getElementById('bgMusic');
let isPlaying = false;

/**
 * Fungsi untuk scroll ke konten utama dan memulai musik
 */
function startApp() {
    const mainContent = document.getElementById('main-content');
    if (mainContent) {
        mainContent.scrollIntoView({ behavior: 'smooth' });
    }
    
    // Auto-play music when "Open" is clicked if not already playing
    if (!isPlaying) {
        toggleMusic();
    }
}

/**
 * Fungsi untuk play/pause background music
 */
function toggleMusic() {
    const icon = document.getElementById('musicIcon');
    
    if (isPlaying) {
        audio.pause();
        icon.innerText = '🔇';
    } else {
        // Handle browser policy for auto-play
        audio.play().catch(error => {
            console.log("Autoplay prevented by browser. Interaction required.");
        });
        icon.innerText = '🎵';
    }
    isPlaying = !isPlaying;
}