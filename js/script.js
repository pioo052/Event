document.addEventListener('DOMContentLoaded', function() {
    // ===== ELEMENTS =====
    const hamburger = document.getElementById('hamburger');
    const nav = document.getElementById('nav');
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav a');
    const backToTop = document.getElementById('backToTop');
    const progressBar = document.getElementById('progressBar');
    const countdownElements = {
        days: document.getElementById('days'),
        hours: document.getElementById('hours'),
        minutes: document.getElementById('minutes'),
        seconds: document.getElementById('seconds')
    };
    const countdownContainer = document.getElementById('countdown');
    const scheduleItems = document.querySelectorAll('.schedule-item');
    const tabButtons = document.querySelectorAll('.tab-button');
    const day1 = document.getElementById('day1');
    const day2 = document.getElementById('day2');
    const downloadBtn = document.getElementById('downloadSchedule');
    const form = document.getElementById('registerForm');
    const shareTwitter = document.getElementById('shareTwitter');
    const shareFacebook = document.getElementById('shareFacebook');
    const shareLinkedIn = document.getElementById('shareLinkedIn');
    const copyLinkBtn = document.getElementById('copyEventLink');
    const fadeElements = document.querySelectorAll('.fade-in');
    const themeToggle = document.getElementById('themeToggle');
    const themeIcon = themeToggle ? themeToggle.querySelector('i') : null;

    // ===== THEME TOGGLE =====
    if (themeToggle && themeIcon) {
        themeToggle.addEventListener('click', () => {
            document.body.classList.toggle('dark-mode');
            if (document.body.classList.contains('dark-mode')) {
                themeIcon.classList.remove('fa-sun');
                themeIcon.classList.add('fa-moon');
            } else {
                themeIcon.classList.remove('fa-moon');
                themeIcon.classList.add('fa-sun');
            }
        });
    }

    // ===== HAMBURGER MENU =====
    if (hamburger && nav) {
        hamburger.addEventListener('click', () => {
            nav.classList.toggle('show');
            hamburger.innerHTML = nav.classList.contains('show') ? '✕' : '☰';
        });
    }

    // ===== SMOOTH SCROLL & CLOSE MOBILE MENU =====
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                if (nav.classList.contains('show')) {
                    nav.classList.remove('show');
                    hamburger.innerHTML = '☰';
                }
            }
        });
    });

    // ===== ACTIVE LINK HIGHLIGHTING ON SCROLL =====
    function highlightActiveLink() {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    }
    window.addEventListener('scroll', highlightActiveLink);

    // ===== PROGRESS BAR =====
    window.addEventListener('scroll', () => {
        const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        progressBar.style.width = scrolled + '%';
    });

    // ===== BACK TO TOP BUTTON =====
    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            backToTop.classList.add('show');
        } else {
            backToTop.classList.remove('show');
        }
    });
    backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // ===== COUNTDOWN TIMER =====
    const eventDate = new Date('March 15, 2026 09:00:00').getTime();

    function updateCountdown() {
        const now = new Date().getTime();
        const distance = eventDate - now;

        if (distance < 0) {
            countdownContainer.innerHTML = '<div class="countdown-message">🚀 Event has started!</div>';
            return;
        }

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        countdownElements.days.textContent = days < 10 ? '0' + days : days;
        countdownElements.hours.textContent = hours < 10 ? '0' + hours : hours;
        countdownElements.minutes.textContent = minutes < 10 ? '0' + minutes : minutes;
        countdownElements.seconds.textContent = seconds < 10 ? '0' + seconds : seconds;
    }

    updateCountdown();
    setInterval(updateCountdown, 1000);

    // ===== CURRENT SESSION HIGHLIGHT (demo) =====
    function highlightCurrentSession() {
        // Remove any existing highlight
        scheduleItems.forEach(item => item.classList.remove('current'));

        // For demo, we'll highlight a session based on the active day
        const activeDay = document.querySelector('.schedule-content:not(.hidden)');
        if (!activeDay) return;

        const items = activeDay.querySelectorAll('.schedule-item');
        if (items.length >= 3) {
            // Highlight the third session as an example (e.g., Panel)
            items[2].classList.add('current');
        }
    }
    highlightCurrentSession();

    // ===== SCHEDULE TABS =====
    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            tabButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            const day = button.getAttribute('data-day');
            if (day === 'day1') {
                day1.classList.remove('hidden');
                day2.classList.add('hidden');
            } else {
                day1.classList.add('hidden');
                day2.classList.remove('hidden');
            }
            highlightCurrentSession(); // re‑highlight after tab change
        });
    });

    // ===== DOWNLOAD SCHEDULE (dummy) =====
    if (downloadBtn) {
        downloadBtn.addEventListener('click', () => {
            alert('Schedule PDF download would start here. (Demo)');
        });
    }

    // ===== FORM SUBMISSION (demo) =====
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Thank you for registering! We will send you a confirmation email shortly.');
            form.reset();
        });
    }

    // ===== SHARE BUTTONS =====
    const eventTitle = encodeURIComponent('Tech Horizons 2026');
    const eventUrl = encodeURIComponent(window.location.href);
    const eventDescription = encodeURIComponent('Join us for an inspiring tech event!');

    if (shareTwitter) {
        shareTwitter.href = `https://twitter.com/intent/tweet?text=${eventTitle}&url=${eventUrl}`;
        shareTwitter.target = '_blank';
    }
    if (shareFacebook) {
        shareFacebook.href = `https://www.facebook.com/sharer/sharer.php?u=${eventUrl}`;
        shareFacebook.target = '_blank';
    }
    if (shareLinkedIn) {
        shareLinkedIn.href = `https://www.linkedin.com/sharing/share-offsite/?url=${eventUrl}`;
        shareLinkedIn.target = '_blank';
    }
    if (copyLinkBtn) {
        copyLinkBtn.addEventListener('click', () => {
            navigator.clipboard.writeText(window.location.href).then(() => {
                alert('Event link copied to clipboard!');
            });
        });
    }

    // ===== SCROLL ANIMATIONS (Intersection Observer) =====
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1 });

    fadeElements.forEach(el => observer.observe(el));

    // ===== STICKY HEADER OPACITY (optional) =====
    const header = document.querySelector('.header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            header.style.backgroundColor = 'var(--header-bg)';
        } else {
            header.style.backgroundColor = 'var(--header-bg)';
        }
    });
});