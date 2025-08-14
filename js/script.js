// Malaysia Airlines Enrich Homepage JavaScript

// Carousel functionality
let currentSlideIndex = 0;
let carouselInterval;
let isCarouselPlaying = true;

function showSlide(index) {
    const slides = document.querySelectorAll('.carousel-slide');
    const dots = document.querySelectorAll('.carousel-dot');
    
    // Hide all slides
    slides.forEach(slide => slide.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));
    
    // Show current slide
    if (slides[index]) {
        slides[index].classList.add('active');
        dots[index].classList.add('active');
    }
}

function changeSlide(direction) {
    const slides = document.querySelectorAll('.carousel-slide');
    currentSlideIndex += direction;
    
    if (currentSlideIndex >= slides.length) {
        currentSlideIndex = 0;
    } else if (currentSlideIndex < 0) {
        currentSlideIndex = slides.length - 1;
    }
    
    showSlide(currentSlideIndex);
}

function currentSlide(index) {
    currentSlideIndex = index - 1;
    showSlide(currentSlideIndex);
}

function startCarousel() {
    carouselInterval = setInterval(() => {
        changeSlide(1);
    }, 4000);
}

function stopCarousel() {
    clearInterval(carouselInterval);
}

function toggleCarouselPlayback() {
    const icon = document.getElementById('playPauseIcon');
    
    if (isCarouselPlaying) {
        stopCarousel();
        icon.className = 'fas fa-play';
        isCarouselPlaying = false;
    } else {
        startCarousel();
        icon.className = 'fas fa-pause';
        isCarouselPlaying = true;
    }
}

// Alert Banner
function closeAlert() {
    const alertBanner = document.getElementById('alertBanner');
    alertBanner.style.display = 'none';
}

// Carousel Controls
let carouselPaused = false;

function toggleCarousel() {
    const carousel = document.getElementById('mainCarousel');
    const icon = document.getElementById('playPauseIcon');
    const bsCarousel = bootstrap.Carousel.getInstance(carousel);
    
    if (carouselPaused) {
        bsCarousel.cycle();
        icon.className = 'fas fa-pause';
        carouselPaused = false;
    } else {
        bsCarousel.pause();
        icon.className = 'fas fa-play';
        carouselPaused = true;
    }
}

// Scroll Functions for Product Carousels
function scrollProducts(direction) {
    const container = document.getElementById('newsProductsRow');
    const scrollAmount = 320; // Width of one card plus gap
    
    if (direction === 'prev') {
        container.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
    } else {
        container.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
}

function scrollPromotions(direction) {
    const container = document.getElementById('promotionsRow');
    const scrollAmount = 320; // Width of one card plus gap
    
    if (direction === 'prev') {
        container.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
    } else {
        container.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
}

function scrollDestinations(direction) {
    const container = document.getElementById('destinationsRow');
    const scrollAmount = 320; // Width of one card plus gap
    
    if (direction === 'prev') {
        container.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
    } else {
        container.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
}

// Scroll to Top
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// Navigation Tab Functionality
document.addEventListener('DOMContentLoaded', function() {
    // Initialize carousel
    if (document.querySelector('.main-carousel')) {
        showSlide(0);
        startCarousel();
        
        // Add pause/play button event listener
        const pausePlayBtn = document.getElementById('pausePlayBtn');
        if (pausePlayBtn) {
            pausePlayBtn.addEventListener('click', toggleCarouselPlayback);
        }
    }
    
    const navTabs = document.querySelectorAll('.nav-tabs .nav-link');
    
    navTabs.forEach(tab => {
        tab.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Remove active class from all tabs
            navTabs.forEach(t => t.classList.remove('active'));
            
            // Add active class to clicked tab
            this.classList.add('active');
            
            // Handle tab content switching here if needed
            const tabType = this.getAttribute('data-tab');
            console.log('Switched to tab:', tabType);
        });
    });
    
    // Auto-play carousel
    const carousel = new bootstrap.Carousel(document.getElementById('mainCarousel'), {
        interval: 4000,
        wrap: true
    });
    
    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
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
    
    // Add scroll effects
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const parallax = document.querySelector('.hero-background');
        
        if (parallax) {
            const speed = scrolled * 0.5;
            parallax.style.transform = `translateY(${speed}px)`;
        }
    });
    
    // Initialize tooltips
    const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    tooltipTriggerList.map(function (tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl);
    });
    
    // Handle responsive navigation
    const navbarToggler = document.querySelector('.navbar-toggler');
    const navbarCollapse = document.querySelector('.navbar-collapse');
    
    if (navbarToggler && navbarCollapse) {
        navbarToggler.addEventListener('click', function() {
            navbarCollapse.classList.toggle('show');
        });
    }
    
    // Handle dropdown menus
    const dropdownElements = document.querySelectorAll('.dropdown-toggle');
    dropdownElements.forEach(dropdown => {
        dropdown.addEventListener('click', function(e) {
            e.preventDefault();
            const dropdownMenu = this.nextElementSibling;
            dropdownMenu.classList.toggle('show');
        });
    });
    
    // Close dropdowns when clicking outside
    document.addEventListener('click', function(e) {
        if (!e.target.closest('.dropdown')) {
            document.querySelectorAll('.dropdown-menu.show').forEach(menu => {
                menu.classList.remove('show');
            });
        }
    });
    
    // Handle search functionality
    const searchModal = document.getElementById('searchModal');
    if (searchModal) {
        searchModal.addEventListener('shown.bs.modal', function() {
            const searchInput = searchModal.querySelector('input[type="text"]');
            if (searchInput) {
                searchInput.focus();
            }
        });
    }
    
    // Add loading states for external links
    document.querySelectorAll('a[href^="http"]').forEach(link => {
        link.addEventListener('click', function() {
            // Add loading indicator if needed
            console.log('External link clicked:', this.href);
        });
    });
    
    // Handle form submissions
    document.querySelectorAll('form').forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            console.log('Form submitted:', this);
            // Handle form submission logic here
        });
    });
    
    // Intersection Observer for animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    document.querySelectorAll('.card, .section-title').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// Utility functions
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Handle window resize
window.addEventListener('resize', debounce(function() {
    // Handle responsive adjustments
    console.log('Window resized');
}, 250));