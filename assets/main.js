/* =========================================================
   DHANGADHI SANJEEVANI HOSPITAL - SHARED SCRIPTS
   ========================================================= */

(function () {
    'use strict';

    /* =====================================================
       1. MOBILE MENU TOGGLE
       ===================================================== */
    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.getElementById('navLinks');

    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', function () {
            navLinks.classList.toggle('active');
            const icon = menuToggle.querySelector('i');
            if (icon) {
                icon.classList.toggle('fa-bars');
                icon.classList.toggle('fa-times');
            }
        });

        // Close menu when clicking a normal link
        document.querySelectorAll('.nav-links a').forEach(function (link) {
            link.addEventListener('click', function (e) {
                // On mobile: toggle dropdown instead of navigating
                if (
                    link.classList.contains('dropdown-toggle') &&
                    window.innerWidth <= 900
                ) {
                    e.preventDefault();
                    const dropdown = document.getElementById('serviceDropdown');
                    if (dropdown) dropdown.classList.toggle('open');
                    return;
                }

                // Close mobile menu
                navLinks.classList.remove('active');
                const icon = menuToggle.querySelector('i');
                if (icon) {
                    icon.classList.add('fa-bars');
                    icon.classList.remove('fa-times');
                }
            });
        });
    }

    /* =====================================================
       2. HERO SLIDER (auto-rotate + manual controls)
       ===================================================== */
    const slides = document.querySelectorAll('.hero-slide');
    const dots = document.querySelectorAll('.slider-dot');
    const caption = document.getElementById('sliderCaption');

    if (slides.length > 0) {
        const captions = [
            { tag: 'WELCOME', text: 'Modern Healthcare Facility' },
            { tag: 'OUR TEAM', text: 'Expert Doctors & Nurses' },
            { tag: 'COMPASSION', text: 'Patient-Centered Care' },
            { tag: 'EMERGENCY', text: '24/7 Emergency Support' }
        ];

        let currentSlide = 0;
        let sliderInterval = null;
        const SLIDE_DURATION = 4500;

        function goToSlide(index) {
            if (index < 0) index = slides.length - 1;
            if (index >= slides.length) index = 0;

            slides.forEach(function (slide, i) {
                slide.classList.toggle('active', i === index);
            });
            dots.forEach(function (dot, i) {
                dot.classList.toggle('active', i === index);
            });

            if (caption && captions[index]) {
                caption.innerHTML =
                    '<small>' + captions[index].tag + '</small>' +
                    '<h3>' + captions[index].text + '</h3>';
            }
            currentSlide = index;
        }

        function nextSlide() {
            goToSlide(currentSlide + 1);
        }

        function prevSlide() {
            goToSlide(currentSlide - 1);
        }

        function startSlider() {
            stopSlider();
            sliderInterval = setInterval(nextSlide, SLIDE_DURATION);
        }

        function stopSlider() {
            if (sliderInterval) clearInterval(sliderInterval);
        }

        const nextBtn = document.getElementById('nextSlide');
        const prevBtn = document.getElementById('prevSlide');

        if (nextBtn) {
            nextBtn.addEventListener('click', function () {
                nextSlide();
                startSlider();
            });
        }

        if (prevBtn) {
            prevBtn.addEventListener('click', function () {
                prevSlide();
                startSlider();
            });
        }

        dots.forEach(function (dot) {
            dot.addEventListener('click', function () {
                goToSlide(parseInt(dot.dataset.index, 10));
                startSlider();
            });
        });

        // Pause slider when tab is hidden
        document.addEventListener('visibilitychange', function () {
            if (document.hidden) {
                stopSlider();
            } else {
                startSlider();
            }
        });

        startSlider();
    }

    /* =====================================================
       3. SCROLL EFFECTS (active nav + back to top)
       ===================================================== */
    const sections = document.querySelectorAll('section[id]');
    const navItems = document.querySelectorAll('.nav-links > li > a');
    const backToTop = document.getElementById('backToTop');

    if (sections.length > 0) {
        window.addEventListener('scroll', function () {
            let current = '';
            sections.forEach(function (section) {
                const top = section.offsetTop - 110;
                if (window.scrollY >= top) current = section.getAttribute('id');
            });

            navItems.forEach(function (item) {
                item.classList.remove('active');
                const href = item.getAttribute('href');
                if (
                    href === '#' + current &&
                    !item.classList.contains('btn-book') &&
                    !item.classList.contains('dropdown-toggle')
                ) {
                    item.classList.add('active');
                }
            });

            if (backToTop) {
                backToTop.classList.toggle('show', window.scrollY > 400);
            }
        });
    }

    if (backToTop) {
        backToTop.addEventListener('click', function () {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    /* =====================================================
       4. STATS COUNTER ANIMATION
       ===================================================== */
    const statNumbers = document.querySelectorAll('.stat-item h3');
    let counterStarted = false;

    function animateCounters() {
        if (counterStarted || statNumbers.length === 0) return;

        const statsSection = document.querySelector('.stats');
        if (!statsSection) return;

        const rect = statsSection.getBoundingClientRect();
        if (rect.top < window.innerHeight - 100) {
            counterStarted = true;
            statNumbers.forEach(function (stat) {
                const target = parseInt(stat.getAttribute('data-count'), 10);
                const duration = 2000;
                const startTime = performance.now();

                function update(now) {
                    const progress = Math.min((now - startTime) / duration, 1);
                    stat.textContent = Math.floor(progress * target).toLocaleString();
                    if (progress < 1) {
                        requestAnimationFrame(update);
                    } else {
                        stat.textContent = target.toLocaleString();
                    }
                }
                requestAnimationFrame(update);
            });
        }
    }

    window.addEventListener('scroll', animateCounters);
    window.addEventListener('load', animateCounters);

    /* =====================================================
       5. FAQ ACCORDION
       ===================================================== */
    const faqQuestions = document.querySelectorAll('.faq-question');
    if (faqQuestions.length > 0) {
        faqQuestions.forEach(function (q) {
            q.addEventListener('click', function () {
                const item = q.parentElement;
                const isOpen = item.classList.contains('open');

                document.querySelectorAll('.faq-item').forEach(function (i) {
                    i.classList.remove('open');
                });

                if (!isOpen) item.classList.add('open');
            });
        });
    }

    /* =====================================================
       6. APPOINTMENT / CONTACT FORM
       ===================================================== */
    const appointmentForm = document.getElementById('appointmentForm');
    if (appointmentForm) {
        appointmentForm.addEventListener('submit', function (e) {
            e.preventDefault();
            const btn = this.querySelector('.btn-submit');
            if (!btn) return;

            const original = btn.innerHTML;
            btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
            btn.disabled = true;

            setTimeout(function () {
                btn.innerHTML = '<i class="fas fa-check"></i> Request Sent!';
                setTimeout(function () {
                    alert('Thank you! Your request has been received. Our team will contact you shortly.');
                    appointmentForm.reset();
                    btn.innerHTML = original;
                    btn.disabled = false;
                }, 800);
            }, 1400);
        });
    }

    /* =====================================================
       7. CLOSE DROPDOWN WHEN CLICKING OUTSIDE
       ===================================================== */
    document.addEventListener('click', function (e) {
        const dd = document.getElementById('serviceDropdown');
        if (dd && !dd.contains(e.target)) {
            dd.classList.remove('open');
        }
    });

    /* =====================================================
       8. CURRENT YEAR IN FOOTER
       ===================================================== */
    const yearEl = document.getElementById('year');
    if (yearEl) {
        yearEl.textContent = new Date().getFullYear();
    }

    /* =====================================================
       9. SMOOTH SCROLL FOR ANCHOR LINKS (same page)
       ===================================================== */
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href === '#' || href === '') return;

            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });

    /* =====================================================
       10. NAVBAR SHADOW ON SCROLL
       ===================================================== */
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        window.addEventListener('scroll', function () {
            if (window.scrollY > 10) {
                navbar.style.boxShadow = '0 4px 25px rgba(0,0,0,0.10)';
            } else {
                navbar.style.boxShadow = '0 2px 20px rgba(0,0,0,0.06)';
            }
        });
    }
})();