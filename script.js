document.addEventListener('DOMContentLoaded', () => {
    const revealBtn = document.getElementById('reveal-btn');
    const modal = document.getElementById('surprise-modal');
    const closeBtn = document.querySelector('.close-btn');
    const roseVideo = document.getElementById('rose-video');
    const bgVideo = document.getElementById('bg-video');

    // Function to open modal
    revealBtn.addEventListener('click', () => {
        modal.classList.add('show');
        modal.classList.remove('hidden');

        // Play the surprise video
        roseVideo.muted = true;
        roseVideo.play().catch(error => {
            console.log("Auto-play prevented (user interaction needed usually): ", error);
        });

        // Optional: Pause background video to focus on the surprise
        bgVideo.pause();

        // Add confetti effect
        createConfetti();
    });

    // Function to close modal
    closeBtn.addEventListener('click', () => {
        closeModal();
    });

    // Close if clicking outside the modal content
    window.addEventListener('click', (event) => {
        if (event.target === modal) {
            closeModal();
        }
    });

    function closeModal() {
        modal.classList.remove('show');
        setTimeout(() => {
            modal.classList.add('hidden');
        }, 500); // Wait for transition

        // Stop the surprise video
        roseVideo.pause();
        roseVideo.currentTime = 0;

        // Resume background video
        bgVideo.play();
    }

    // Scroll Reveal Logic
    const poemSections = document.querySelectorAll('.poem-section');

    const observerOptions = {
        threshold: 0.6 // Reveal when 60% of the section is visible
    };

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const heart = entry.target.querySelector('.reveal-heart');
                const content = entry.target.querySelector('.poem-content');

                // Animate Heart
                heart.classList.add('active');

                // Reveal Content after a slight delay
                setTimeout(() => {
                    content.classList.add('visible');
                    // Optional: hide heart after reveal for a clean look
                    heart.style.opacity = '0.3';
                }, 600);
            }
        });
    }, observerOptions);

    poemSections.forEach(section => revealObserver.observe(section));

    // Birthday Section Special Effect
    const birthdaySection = document.querySelector('.birthday-section');
    const bdayObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                createBirthdayConfetti();
            }
        });
    }, { threshold: 0.5 });

    if (birthdaySection) bdayObserver.observe(birthdaySection);

    function createBirthdayConfetti() {
        // Gold and Red confetti for birthday
        const colors = ['#ffd700', '#ff0000', '#ffffff', '#ff69b4'];
        for (let i = 0; i < 100; i++) {
            setTimeout(() => createSingleConfetti(colors), i * 20);
        }
    }

    function createSingleConfetti(colors) {
        const confetti = document.createElement('div');
        const color = colors[Math.floor(Math.random() * colors.length)];
        const left = Math.random() * 100 + 'vw';
        const duration = Math.random() * 3 + 3 + 's';

        confetti.style.position = 'fixed';
        confetti.style.top = '-10px';
        confetti.style.left = left;
        confetti.style.width = '10px';
        confetti.style.height = '10px';
        confetti.style.backgroundColor = color;
        confetti.style.borderRadius = '50%';
        confetti.style.zIndex = '1000';
        confetti.style.animation = `fall ${duration} linear forwards`;

        document.body.appendChild(confetti);
        setTimeout(() => confetti.remove(), parseFloat(duration) * 1000);
    }

    // Simple confetti effect (Existing function renamed/reused)
    function createConfetti() {
        createBirthdayConfetti(); // Reuse the enhanced one
    }
});
