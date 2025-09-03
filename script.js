// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Get all flip cards
    const flipCards = document.querySelectorAll('.flip-card');
    
    // Check if device is touch-enabled
    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    
    // Handle card interactions
    flipCards.forEach(card => {
        if (isTouchDevice) {
            // For touch devices, toggle flip on tap
            card.addEventListener('click', function(e) {
                e.preventDefault();
                this.classList.toggle('flipped');
                
                // Remove flipped class from other cards
                flipCards.forEach(otherCard => {
                    if (otherCard !== this && otherCard.classList.contains('flipped')) {
                        otherCard.classList.remove('flipped');
                    }
                });
            });
        } else {
            // For desktop, flip is handled by CSS hover
            // But we can add click functionality as well
            card.addEventListener('click', function(e) {
                e.preventDefault();
                this.classList.toggle('flipped');
            });
        }
    });
    
    // Handle window resize for responsive behavior
    let resizeTimer;
    window.addEventListener('resize', function() {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(function() {
            handleResponsiveLayout();
        }, 250);
    });
    
    // Initial responsive check
    handleResponsiveLayout();
    
    // Function to handle responsive layout adjustments
    function handleResponsiveLayout() {
        const width = window.innerWidth;
        const container = document.querySelector('.container');
        
        if (width <= 768) {
            // Mobile layout
            document.body.classList.add('mobile-view');
            document.body.classList.remove('tablet-view', 'desktop-view');
        } else if (width <= 1024) {
            // Tablet layout
            document.body.classList.add('tablet-view');
            document.body.classList.remove('mobile-view', 'desktop-view');
        } else {
            // Desktop layout
            document.body.classList.add('desktop-view');
            document.body.classList.remove('mobile-view', 'tablet-view');
        }
    }
    
    // Add hint animation replay on first card
    const firstCard = document.querySelector('.flip-card[data-card="1"]');
    if (firstCard) {
        // Replay hint animation every 10 seconds if card hasn't been interacted with
        let hintInterval = setInterval(function() {
            if (!firstCard.classList.contains('flipped') && !firstCard.matches(':hover')) {
                firstCard.style.animation = 'none';
                setTimeout(function() {
                    firstCard.style.animation = 'jiggle 0.5s ease-in-out 2';
                }, 10);
            }
        }, 10000);
        
        // Stop hint animation once user interacts with any card
        flipCards.forEach(card => {
            card.addEventListener('click', function() {
                clearInterval(hintInterval);
            });
            card.addEventListener('mouseenter', function() {
                clearInterval(hintInterval);
            });
        });
    }
    
    // Accessibility improvements
    flipCards.forEach((card, index) => {
        // Add keyboard navigation
        card.setAttribute('tabindex', '0');
        card.setAttribute('role', 'button');
        card.setAttribute('aria-label', `Flip card ${index + 1} to see solution`);
        
        // Handle keyboard events
        card.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                this.classList.toggle('flipped');
                
                // Update aria-label based on state
                if (this.classList.contains('flipped')) {
                    this.setAttribute('aria-label', `Card ${index + 1} showing solution. Press Enter to flip back`);
                } else {
                    this.setAttribute('aria-label', `Flip card ${index + 1} to see solution`);
                }
            }
        });
    });
    
    // Smooth scroll for any anchor links (future enhancement)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // Performance optimization: Lazy load images when cards come into view
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const card = entry.target;
                    // Images are loaded via CSS background-image, so we just add a class
                    card.classList.add('loaded');
                    observer.unobserve(card);
                }
            });
        }, {
            rootMargin: '50px'
        });
        
        flipCards.forEach(card => {
            imageObserver.observe(card);
        });
    }
    
    // Debug info (can be removed in production)
    console.log('KODAK Lenses Vision Solutions - Interactive cards loaded');
    console.log('Touch device detected:', isTouchDevice);
    console.log('Screen width:', window.innerWidth);
});

// Utility function to detect if user prefers reduced motion
function prefersReducedMotion() {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

// Apply reduced motion if user prefers it
if (prefersReducedMotion()) {
    document.documentElement.style.setProperty('--animation-duration', '0.01s');
}
