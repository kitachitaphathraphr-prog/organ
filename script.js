// script.js - Interactive functions for the portfolio website

document.addEventListener('DOMContentLoaded', () => {
    
    /* 1. LOADING SCREEN DISMISS */
    const loader = document.getElementById('loader');
    window.addEventListener('load', () => {
        setTimeout(() => {
            loader.classList.add('fade-out');
        }, 500); // Small delay to let users see the nice loader effect
    });
    
    // Fallback: If loading takes too long, dismiss loader after 5 seconds
    setTimeout(() => {
        if (!loader.classList.contains('fade-out')) {
            loader.classList.add('fade-out');
        }
    }, 5000);

    /* 2. MOBILE MENU TOGGLE */
    const mobileToggle = document.querySelector('.mobile-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    mobileToggle.addEventListener('click', () => {
        mobileToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close mobile menu when clicking a link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileToggle.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    /* 3. SCROLL PROGRESS & NAVBAR SCROLLED STATE */
    const scrollProgress = document.getElementById('scroll-progress');
    const navbar = document.querySelector('.navbar');
    const backToTopBtn = document.getElementById('back-to-top');

    window.addEventListener('scroll', () => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
        
        // Update Scroll Progress Bar
        scrollProgress.style.width = scrollPercent + '%';

        // Navbar scrolled height and background blur intensity change
        if (scrollTop > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Show/Hide Back to Top Button
        if (scrollTop > 400) {
            backToTopBtn.classList.add('show');
        } else {
            backToTopBtn.classList.remove('show');
        }
    });

    /* 4. BACK TO TOP CLICK ACTION */
    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    /* 5. ACTIVE NAV LINK HIGHLIGHT ON SCROLL (INTERSECTION OBSERVER) */
    const sections = document.querySelectorAll('section');
    const observerOptions = {
        root: null,
        rootMargin: '-30% 0px -60% 0px', // Trigger when section occupies the mid-viewport
        threshold: 0
    };

    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, observerOptions);

    sections.forEach(section => {
        sectionObserver.observe(section);
    });

    /* 6. ANIMATED SKILLS PROGRESS BARS ON VISIBILITY */
    const skillsSection = document.getElementById('skills');
    const progressBars = document.querySelectorAll('.progress-bar-fill');

    const skillsObserverOptions = {
        root: null,
        threshold: 0.1 // Trigger early as soon as section is visible
    };

    const skillsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                progressBars.forEach(bar => {
                    const percent = bar.getAttribute('data-percent');
                    bar.style.width = percent;
                });
                // Stop observing after animating
                skillsObserver.unobserve(entry.target);
            }
        });
    }, skillsObserverOptions);

    if (skillsSection) {
        skillsObserver.observe(skillsSection);
    }

    /* 7. CUSTOM LIGHTBOX GALLERY */
    const galleryItems = document.querySelectorAll('.gallery-item');
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxCaption = document.getElementById('lightbox-caption');
    const lightboxClose = document.querySelector('.lightbox-close');
    const lightboxPrev = document.querySelector('.lightbox-prev');
    const lightboxNext = document.querySelector('.lightbox-next');
    
    let currentIndex = 0;
    const imagesList = [];

    // Build the image sources list dynamically from DOM
    galleryItems.forEach((item, index) => {
        const img = item.querySelector('img');
        imagesList.push({
            src: img.getAttribute('src'),
            alt: img.getAttribute('alt') || `Artwork ${index + 1}`
        });

        item.addEventListener('click', () => {
            currentIndex = index;
            openLightbox();
        });
    });

    function openLightbox() {
        updateLightboxContent();
        lightbox.classList.add('show');
        document.body.style.overflow = 'hidden'; // Lock body scroll
    }

    function closeLightbox() {
        lightbox.classList.remove('show');
        document.body.style.overflow = ''; // Unlock body scroll
    }

    function updateLightboxContent() {
        const currentImg = imagesList[currentIndex];
        lightboxImg.src = currentImg.src;
        lightboxCaption.textContent = currentImg.alt;
    }

    function showNextImage() {
        currentIndex = (currentIndex + 1) % imagesList.length;
        updateLightboxContent();
    }

    function showPrevImage() {
        currentIndex = (currentIndex - 1 + imagesList.length) % imagesList.length;
        updateLightboxContent();
    }

    // Lightbox Event Listeners
    lightboxClose.addEventListener('click', closeLightbox);
    lightboxNext.addEventListener('click', showNextImage);
    lightboxPrev.addEventListener('click', showPrevImage);

    // Close on overlay click
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });

    // Keyboard navigation (Esc, Left, Right arrow)
    document.addEventListener('keydown', (e) => {
        if (!lightbox.classList.contains('show')) return;
        
        if (e.key === 'Escape') {
            closeLightbox();
        } else if (e.key === 'ArrowRight') {
            showNextImage();
        } else if (e.key === 'ArrowLeft') {
            showPrevImage();
        }
    });

    /* 8. DOWNLOAD PORTFOLIO MOCK ACTION */
    const downloadBtn = document.getElementById('download-portfolio');
    if (downloadBtn) {
        downloadBtn.addEventListener('click', (e) => {
            e.preventDefault();
            
            // Create a styled alert instead of raw alert
            const toast = document.createElement('div');
            toast.className = 'toast-notification';
            toast.innerHTML = `<i class="fa-solid fa-circle-check"></i> กำลังจัดเตรียมไฟล์ Portfolio สำหรับดาวน์โหลด...`;
            document.body.appendChild(toast);
            
            // Style the toast dynamically
            Object.assign(toast.style, {
                position: 'fixed',
                bottom: '30px',
                left: '50%',
                transform: 'translateX(-50%) translateY(100px)',
                background: 'rgba(6, 31, 19, 0.95)',
                color: '#e6f4ed',
                padding: '1rem 2rem',
                borderRadius: '12px',
                border: '1px solid #10b981',
                boxShadow: '0 10px 30px rgba(0,0,0,0.5), 0 0 20px rgba(16,185,129,0.2)',
                zIndex: '999999',
                display: 'flex',
                alignItems: 'center',
                gap: '0.8rem',
                fontSize: '1rem',
                fontFamily: 'inherit',
                transition: 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.5s ease',
                opacity: '0'
            });

            // Trigger animation
            setTimeout(() => {
                toast.style.transform = 'translateX(-50%) translateY(0)';
                toast.style.opacity = '1';
            }, 50);

            // Remove toast after 3 seconds
            setTimeout(() => {
                toast.style.transform = 'translateX(-50%) translateY(100px)';
                toast.style.opacity = '0';
                setTimeout(() => toast.remove(), 500);
                
                // Trigger actual print/save PDF if desired or just direct window.print()
                window.print();
            }, 3000);
        });
    }

    /* 9. INITIALIZE AOS (ANIMATE ON SCROLL) */
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 800,
            easing: 'ease-out-cubic',
            once: true,
            offset: 50
        });
    }

});
