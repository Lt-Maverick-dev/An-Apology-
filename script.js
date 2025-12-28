document.addEventListener('DOMContentLoaded', () => {
    // Redirect to index.html on refresh if not already there
    const perfEntries = performance.getEntriesByType("navigation");
    if (perfEntries.length > 0 && perfEntries[0].type === 'reload') {
        if (!window.location.pathname.endsWith('index.html') && !window.location.pathname.endsWith('/')) {
            window.location.href = 'index.html';
        }
    }

    // Ensure you have a file named 'hover.mp3' in your project folder
    const hoverSound = new Audio('hover.mp3');
    hoverSound.volume = 0.1; // Keep volume very low (10%) for subtlety

    const pageTurnSound = new Audio('pageturn.mp3');
    pageTurnSound.volume = 0.4;

    const popSound = new Audio('pop.mp3');
    popSound.volume = 0.3;

    const container = document.querySelector('.container');

    if (container) {
        container.addEventListener('mouseenter', () => {
            hoverSound.currentTime = 0; // Reset sound to start
            hoverSound.play().catch(() => {}); // Catch errors if autoplay is blocked
        });
    }

    const nextBtn = document.querySelector('.next-btn');
    if (nextBtn) {
        nextBtn.addEventListener('click', (e) => {
            e.preventDefault();
            pageTurnSound.currentTime = 0;
            pageTurnSound.play().catch(() => {});
            setTimeout(() => {
                window.location.href = nextBtn.href;
            }, 400);
        });
    }

    // Handle envelope heart pop sound
    const envelopeIcon = document.querySelector('.envelope-icon');
    if (envelopeIcon) {
        const envelopeBtn = envelopeIcon.closest('.next-btn');
        let popTimer;

        envelopeBtn.addEventListener('mouseenter', () => {
            popTimer = setTimeout(() => {
                popSound.currentTime = 0;
                popSound.play().catch(() => {});

                // Confetti explosion
                const rect = envelopeBtn.getBoundingClientRect();
                const centerX = rect.left + rect.width / 2;
                const centerY = rect.top + rect.height / 2;
                const colors = ['#ff80ab', '#ffc1e3', '#ffffff', '#fccb90', '#d57eeb'];

                for (let i = 0; i < 30; i++) {
                    const confetti = document.createElement('div');
                    confetti.classList.add('confetti');
                    confetti.style.left = centerX + 'px';
                    confetti.style.top = centerY + 'px';
                    confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];

                    const angle = Math.random() * Math.PI * 2;
                    const velocity = 30 + Math.random() * 100;
                    const tx = Math.cos(angle) * velocity;
                    const ty = Math.sin(angle) * velocity;
                    const rot = Math.random() * 360;

                    confetti.style.setProperty('--tx', `${tx}px`);
                    confetti.style.setProperty('--ty', `${ty}px`);
                    confetti.style.setProperty('--rot', `${rot}deg`);
                    confetti.style.animation = `confetti-fall 1s ease-out forwards, sparkle 0.3s ease-in-out infinite`;

                    document.body.appendChild(confetti);
                    setTimeout(() => confetti.remove(), 1000);
                }
            }, 600); // Matches CSS transition delay for the heart
        });

        envelopeBtn.addEventListener('mouseleave', () => {
            clearTimeout(popTimer);
        });
    }
});