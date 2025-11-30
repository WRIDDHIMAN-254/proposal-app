// WillYouBeMine - Cinematic App Logic

document.addEventListener('DOMContentLoaded', () => {
    // --- Selectors ---
    const btnYes = document.getElementById('btn-yes');
    const btnMaybe = document.getElementById('btn-maybe');
    const btnNo = document.getElementById('btn-no');

    const modalMaybe = document.getElementById('modal-maybe');
    const btnCloseMaybe = document.getElementById('btn-close-maybe');

    const overlayYes = document.getElementById('overlay-yes');
    const btnSaveReply = document.getElementById('btn-save-reply');
    const replyText = document.getElementById('reply-text');

    const proposalText = document.getElementById('proposal-text');
    const btnShare = document.getElementById('btn-share');

    const btnMusic = document.getElementById('btn-music');
    const bgMusic = document.getElementById('bg-music');
    const toggleNickname = document.getElementById('toggle-nickname');

    // --- Scroll Animations (Intersection Observer) ---
    const observerOptions = {
        threshold: 0.2
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    document.querySelectorAll('section').forEach(section => {
        observer.observe(section);
    });

    // --- Music Control ---
    let isPlaying = false;
    btnMusic.addEventListener('click', () => {
        if (isPlaying) {
            bgMusic.pause();
            btnMusic.innerText = "🎵";
        } else {
            bgMusic.play().catch(e => console.log("Audio play failed (user interaction needed):", e));
            btnMusic.innerText = "⏸️";
        }
        isPlaying = !isPlaying;
    });

    // --- Secret Nickname Mode ---
    const originalText = "I can’t imagine a future without you. Will you be mine — forever? 💍";
    const nicknameText = "I can’t imagine a future without you, AISH. Will you be mine — forever? 💍";

    toggleNickname.addEventListener('change', (e) => {
        const textSpan = document.querySelector('.typewriter-text');
        if (e.target.checked) {
            textSpan.innerText = nicknameText;
        } else {
            textSpan.innerText = originalText;
        }
        // Reset animation
        textSpan.style.animation = 'none';
        textSpan.offsetHeight; /* trigger reflow */
        textSpan.style.animation = null;
    });

    // --- Button Interactions ---

    btnYes.addEventListener('click', () => {
        startConfetti();
        overlayYes.classList.remove('hidden');
        if (!isPlaying) {
            // Optional: Auto-play music on Yes if not already playing
            bgMusic.play().catch(e => { });
            btnMusic.innerText = "⏸️";
            isPlaying = true;
        }
    });

    btnMaybe.addEventListener('click', () => {
        modalMaybe.classList.remove('hidden');
    });

    btnCloseMaybe.addEventListener('click', () => {
        modalMaybe.classList.add('hidden');
    });

    btnNo.addEventListener('click', () => {
        proposalText.innerHTML = "Thank you for being honest. I’ll always be grateful for the moments we shared. Your happiness will always matter to me. 💜";
        document.querySelector('.buttons-container').style.display = 'none';
        document.querySelector('.heart-icon').innerHTML = "💜";
        // Hide other sections
        document.querySelectorAll('section:not(.hero)').forEach(el => el.style.display = 'none');
    });

    btnSaveReply.addEventListener('click', () => {
        const note = replyText.value;
        if (note.trim()) {
            localStorage.setItem('proposal_reply', note);
            alert('Note saved to this device! ❤️');
        }
        overlayYes.classList.add('hidden');
    });

    btnShare.addEventListener('click', async () => {
        try {
            await navigator.clipboard.writeText(window.location.href);
            const originalText = btnShare.innerText;
            btnShare.innerText = "Link Copied! 📋";
            setTimeout(() => {
                btnShare.innerText = originalText;
            }, 2000);
        } catch (err) {
            console.error('Failed to copy: ', err);
            alert('Could not copy link. Please copy the URL manually.');
        }
    });

    // Close modals on outside click
    window.addEventListener('click', (e) => {
        if (e.target === modalMaybe) {
            modalMaybe.classList.add('hidden');
        }
    });

    // --- Confetti Logic ---
    const canvas = document.getElementById('confetti-canvas');
    const ctx = canvas.getContext('2d');
    let confetti = [];
    let animationId = null;

    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    function startConfetti() {
        confetti = [];
        const colors = ['#d81b60', '#f8bbd0', '#880e4f', '#FFD700', '#FFF'];

        for (let i = 0; i < 150; i++) {
            confetti.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height - canvas.height,
                color: colors[Math.floor(Math.random() * colors.length)],
                size: Math.random() * 10 + 5,
                speedY: Math.random() * 3 + 2,
                speedX: Math.random() * 2 - 1,
                rotation: Math.random() * 360,
                rotationSpeed: Math.random() * 5 - 2.5
            });
        }

        if (!animationId) {
            animateConfetti();
        }
    }

    function animateConfetti() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        confetti.forEach((p, index) => {
            p.y += p.speedY;
            p.x += p.speedX;
            p.rotation += p.rotationSpeed;

            ctx.save();
            ctx.translate(p.x, p.y);
            ctx.rotate(p.rotation * Math.PI / 180);
            ctx.fillStyle = p.color;
            ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
            ctx.restore();

            if (p.y > canvas.height) {
                p.y = -p.size;
                p.x = Math.random() * canvas.width;
            }
        });

        animationId = requestAnimationFrame(animateConfetti);

        setTimeout(() => {
            cancelAnimationFrame(animationId);
            animationId = null;
            ctx.clearRect(0, 0, canvas.width, canvas.height);
        }, 8000);
    }

    // --- Service Worker ---
    if ('serviceWorker' in navigator) {
        window.addEventListener('load', () => {
            navigator.serviceWorker.register('./service-worker.js')
                .then(reg => console.log('SW registered'))
                .catch(err => console.log('SW failed', err));
        });
    }

    // --- Animation Enhancements ---

    // 1. Floating Hearts
    const heartsContainer = document.querySelector('.bg-hearts');
    function createHeart() {
        const heart = document.createElement('div');
        heart.classList.add('floating-heart');
        heart.innerHTML = '❤️';
        heart.style.left = Math.random() * 100 + 'vw';
        heart.style.animationDuration = Math.random() * 3 + 4 + 's'; // 4-7s
        heart.style.opacity = Math.random() * 0.5 + 0.1;
        heart.style.fontSize = Math.random() * 20 + 10 + 'px';

        heartsContainer.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 7000);
    }
    setInterval(createHeart, 800);

    // 2. Staggered Scroll Reveal
    const staggerElements = document.querySelectorAll('.timeline-item, .card, .contract-list li');
    staggerElements.forEach((el, index) => {
        // Reset index for each section group if needed, or just cycle 1-5
        const delayClass = `stagger-${(index % 5) + 1}`;
        el.classList.add(delayClass);
    });

    // 3. Text Shimmer
    const typeWriterText = document.querySelector('.typewriter-text');
    // Add shimmer class after typing is done (approx 3.5s)
    setTimeout(() => {
        typeWriterText.classList.add('shimmer');
    }, 3500);

    // 4. Cursor Heart Trail
    let lastTime = 0;
    document.addEventListener('mousemove', (e) => {
        const now = Date.now();
        if (now - lastTime < 50) return; // Throttle creation
        lastTime = now;

        const heart = document.createElement('div');
        heart.classList.add('cursor-heart');
        heart.innerText = '💖';
        heart.style.left = e.clientX + 'px';
        heart.style.top = e.clientY + 'px';
        // Randomize slightly
        const randomX = (Math.random() - 0.5) * 20;
        const randomY = (Math.random() - 0.5) * 20;
        heart.style.transform = `translate(${randomX}px, ${randomY}px)`;

        document.body.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 1000);
    });

    // 5. 3D Card Tilt
    const cards = document.querySelectorAll('.card');
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = ((y - centerY) / centerY) * -10; // Max 10deg rotation
            const rotateY = ((x - centerX) / centerX) * 10;

            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale(1)';
        });
    });

});
