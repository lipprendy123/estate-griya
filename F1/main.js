window.addEventListener('scroll', () => {
    const navbar = document.getElementById('navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

const mobileMenuToggle = document.getElementById('mobileMenuToggle');
const navMenu = document.getElementById('navMenu');

mobileMenuToggle.addEventListener('click', () => {
    mobileMenuToggle.classList.toggle('active');
    navMenu.classList.toggle('active');
});

const navLinks = document.querySelectorAll('.nav-menu a');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        mobileMenuToggle.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

window.addEventListener('scroll', () => {
    const parallaxElements = document.querySelectorAll('.parallax-bg');
    parallaxElements.forEach(element => {
        const speed = element.dataset.speed || 0.5;
        const yPos = -(window.pageYOffset * speed);
        element.style.transform = `translateY(${yPos}px)`;
    });
});

const observerOptions = {
    threshold: 0.2,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animated');
        }
    });
}, observerOptions);

const animatedElements = document.querySelectorAll('.slide-in-left, .slide-in-right, .zoom-in');
animatedElements.forEach(element => {
    observer.observe(element);
});

let currentSlide = 0;
const slides = document.querySelectorAll('.slide');
const sliderDotsContainer = document.getElementById('sliderDots');
let slideInterval;

slides.forEach((_, index) => {
    const dot = document.createElement('div');
    dot.classList.add('dot');
    if (index === 0) dot.classList.add('active');
    dot.addEventListener('click', () => goToSlide(index));
    sliderDotsContainer.appendChild(dot);
});

const dots = document.querySelectorAll('.slider-dots .dot');

function showSlide(index) {
    slides.forEach(slide => slide.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));
    
    if (index >= slides.length) {
        currentSlide = 0;
    } else if (index < 0) {
        currentSlide = slides.length - 1;
    } else {
        currentSlide = index;
    }
    
    slides[currentSlide].classList.add('active');
    dots[currentSlide].classList.add('active');
}

function nextSlide() {
    showSlide(currentSlide + 1);
}

function prevSlide() {
    showSlide(currentSlide - 1);
}

function goToSlide(index) {
    showSlide(index);
    resetSlideInterval();
}

function resetSlideInterval() {
    clearInterval(slideInterval);
    slideInterval = setInterval(nextSlide, 3000);
}

slideInterval = setInterval(nextSlide, 3000);

document.getElementById('prevBtn').addEventListener('click', () => {
    prevSlide();
    resetSlideInterval();
});

document.getElementById('nextBtn').addEventListener('click', () => {
    nextSlide();
    resetSlideInterval();
});

const sliderContainer = document.querySelector('.slider-container');
sliderContainer.addEventListener('mouseenter', () => {
    clearInterval(slideInterval);
});

sliderContainer.addEventListener('mouseleave', () => {
    slideInterval = setInterval(nextSlide, 3000);
});

const galleryItems = document.querySelectorAll('.gallery-item');
const galleryModal = document.getElementById('galleryModal');
const modalImage = document.getElementById('modalImage');
const modalClose = document.getElementById('modalClose');
const modalPrev = document.getElementById('modalPrev');
const modalNext = document.getElementById('modalNext');

let currentGalleryIndex = 0;
const galleryImages = Array.from(galleryItems).map(item => item.dataset.image);

galleryItems.forEach((item, index) => {
    item.addEventListener('click', () => {
        currentGalleryIndex = index;
        openGalleryModal();
    });
});

function openGalleryModal() {
    galleryModal.classList.add('active');
    modalImage.src = galleryImages[currentGalleryIndex];
    document.body.style.overflow = 'hidden';
}

function closeGalleryModal() {
    galleryModal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

modalClose.addEventListener('click', closeGalleryModal);

galleryModal.addEventListener('click', (e) => {
    if (e.target === galleryModal) {
        closeGalleryModal();
    }
});

modalPrev.addEventListener('click', (e) => {
    e.stopPropagation();
    currentGalleryIndex = (currentGalleryIndex - 1 + galleryImages.length) % galleryImages.length;
    modalImage.src = galleryImages[currentGalleryIndex];
});

modalNext.addEventListener('click', (e) => {
    e.stopPropagation();
    currentGalleryIndex = (currentGalleryIndex + 1) % galleryImages.length;
    modalImage.src = galleryImages[currentGalleryIndex];
});

document.addEventListener('keydown', (e) => {
    if (galleryModal.classList.contains('active')) {
        if (e.key === 'Escape') {
            closeGalleryModal();
        } else if (e.key === 'ArrowLeft') {
            currentGalleryIndex = (currentGalleryIndex - 1 + galleryImages.length) % galleryImages.length;
            modalImage.src = galleryImages[currentGalleryIndex];
        } else if (e.key === 'ArrowRight') {
            currentGalleryIndex = (currentGalleryIndex + 1) % galleryImages.length;
            modalImage.src = galleryImages[currentGalleryIndex];
        }
    }
});

const videoPlayer = document.getElementById('videoPlayer');
const videoPlayBtn = document.getElementById('videoPlayBtn');
const videoProgress = document.getElementById('videoProgress');
const videoProgressBar = document.getElementById('videoProgressBar');
const videoTime = document.getElementById('videoTime');
const videoControls = document.getElementById('videoControls');

let isPlaying = false;

videoPlayBtn.addEventListener('click', () => {
    if (isPlaying) {
        videoPlayer.pause();
        videoPlayBtn.innerHTML = '<i class="fas fa-play"></i>';
        isPlaying = false;
    } else {
        videoPlayer.play();
        videoPlayBtn.innerHTML = '<i class="fas fa-pause"></i>';
        isPlaying = true;
    }
});

videoPlayer.addEventListener('timeupdate', () => {
    const progress = (videoPlayer.currentTime / videoPlayer.duration) * 100;
    videoProgressBar.style.width = progress + '%';
    
    const currentMinutes = Math.floor(videoPlayer.currentTime / 60);
    const currentSeconds = Math.floor(videoPlayer.currentTime % 60);
    const durationMinutes = Math.floor(videoPlayer.duration / 60);
    const durationSeconds = Math.floor(videoPlayer.duration % 60);
    
    videoTime.textContent = `${currentMinutes}:${currentSeconds.toString().padStart(2, '0')} / ${durationMinutes}:${durationSeconds.toString().padStart(2, '0')}`;
});

videoProgress.addEventListener('click', (e) => {
    const rect = videoProgress.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const width = rect.width;
    const percentage = clickX / width;
    videoPlayer.currentTime = percentage * videoPlayer.duration;
});

videoPlayer.addEventListener('ended', () => {
    videoPlayBtn.innerHTML = '<i class="fas fa-play"></i>';
    isPlaying = false;
    videoProgressBar.style.width = '0%';
});

const videoContainer = document.querySelector('.video-container');
let controlsTimeout;

videoContainer.addEventListener('mouseenter', () => {
    clearTimeout(controlsTimeout);
    videoControls.style.opacity = '1';
});

videoContainer.addEventListener('mouseleave', () => {
    if (isPlaying) {
        controlsTimeout = setTimeout(() => {
            videoControls.style.opacity = '0';
        }, 2000);
    }
});

videoContainer.addEventListener('mousemove', () => {
    clearTimeout(controlsTimeout);
    videoControls.style.opacity = '1';
    if (isPlaying) {
        controlsTimeout = setTimeout(() => {
            videoControls.style.opacity = '0';
        }, 2000);
    }
});

videoPlayer.addEventListener('click', () => {
    if (isPlaying) {
        videoPlayer.pause();
        videoPlayBtn.innerHTML = '<i class="fas fa-play"></i>';
        isPlaying = false;
    } else {
        videoPlayer.play();
        videoPlayBtn.innerHTML = '<i class="fas fa-pause"></i>';
        isPlaying = true;
    }
});

const images3d = document.querySelectorAll('.image-3d');
images3d.forEach(img => {
    img.addEventListener('mousemove', (e) => {
        const rect = img.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = (y - centerY) / 10;
        const rotateY = (centerX - x) / 10;
        
        img.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;
    });
    
    img.addEventListener('mouseleave', () => {
        img.style.transform = 'rotateX(0) rotateY(0) scale(1)';
    });
});

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const navbarHeight = document.getElementById('navbar').offsetHeight;
            const targetPosition = target.offsetTop - navbarHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

const whatsappFloat = document.getElementById('whatsappFloat');
setInterval(() => {
    whatsappFloat.style.animation = 'none';
    setTimeout(() => {
        whatsappFloat.style.animation = 'shake 2s infinite';
    }, 10);
}, 5000);

const featureCards = document.querySelectorAll('.feature-card');
featureCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = (y - centerY) / 20;
        const rotateY = (centerX - x) / 20;
        
        card.style.transform = `translateY(-15px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0) rotateX(0) rotateY(0) scale(1)';
    });
});

const specCards = document.querySelectorAll('.spec-card');
specCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = (y - centerY) / 25;
        const rotateY = (centerX - x) / 25;
        
        card.style.transform = `translateY(-10px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0) rotateX(0) rotateY(0) scale(1)';
    });
});

const contactCards = document.querySelectorAll('.contact-card');
contactCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        const icon = card.querySelector('.contact-icon');
        icon.style.transform = 'rotateY(360deg)';
    });
    
    card.addEventListener('mouseleave', () => {
        const icon = card.querySelector('.contact-icon');
        icon.style.transform = 'rotateY(0deg)';
    });
});

document.addEventListener('DOMContentLoaded', () => {
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        img.style.opacity = '0';
        img.style.transition = 'opacity 0.5s ease';
        
        if (img.complete) {
            img.style.opacity = '1';
        } else {
            img.addEventListener('load', () => {
                img.style.opacity = '1';
            });
        }
    });
});

const scrollProgress = document.createElement('div');
scrollProgress.style.position = 'fixed';
scrollProgress.style.top = '0';
scrollProgress.style.left = '0';
scrollProgress.style.height = '3px';
scrollProgress.style.background = 'linear-gradient(90deg, var(--primary-green) 0%, var(--secondary-green) 100%)';
scrollProgress.style.width = '0%';
scrollProgress.style.zIndex = '9999';
scrollProgress.style.transition = 'width 0.1s ease';
document.body.appendChild(scrollProgress);

window.addEventListener('scroll', () => {
    const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (winScroll / height) * 100;
    scrollProgress.style.width = scrolled + '%';
});

const lazyImages = document.querySelectorAll('.gallery-item img');
const lazyLoadObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const img = entry.target;
            img.src = img.src; 
            img.classList.add('loaded');
            observer.unobserve(img);
        }
    });
});

lazyImages.forEach(img => {
    lazyLoadObserver.observe(img);
});

const statNumbers = document.querySelectorAll('.stat-number');
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const target = entry.target;
            const text = target.textContent;
            const hasPlus = text.includes('+');
            const number = parseInt(text.replace(/\D/g, ''));
            
            if (!isNaN(number)) {
                animateCounter(target, 0, number, 2000, hasPlus);
            }
            statsObserver.unobserve(target);
        }
    });
}, { threshold: 0.5 });

statNumbers.forEach(stat => {
    statsObserver.observe(stat);
});

function animateCounter(element, start, end, duration, hasPlus) {
    const range = end - start;
    const increment = range / (duration / 16);
    let current = start;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= end) {
            current = end;
            clearInterval(timer);
        }
        element.textContent = Math.floor(current) + (hasPlus ? '+' : '');
    }, 16);
}

document.querySelectorAll('img').forEach(img => {
    img.addEventListener('contextmenu', (e) => {
        e.preventDefault();
    });
});

document.addEventListener('visibilitychange', () => {
    if (document.hidden && isPlaying) {
        videoPlayer.pause();
        videoPlayBtn.innerHTML = '<i class="fas fa-play"></i>';
        isPlaying = false;
    }
});

console.log('%c🏡 Griya Mulia Cisauk', 'color: #00ff88; font-size: 24px; font-weight: bold;');
console.log('%cHunian Mewah Modern di Lokasi Strategis', 'color: #00cc6a; font-size: 14px;');
console.log('%cWebsite developed with ❤️', 'color: #fff; font-size: 12px;');

window.addEventListener('load', () => {
    const loadTime = performance.now();
    console.log(`%cPage loaded in ${Math.round(loadTime)}ms`, 'color: #00ff88;');
});

document.querySelectorAll('img').forEach(img => {
    img.addEventListener('error', function() {
        this.style.display = 'none';
        console.warn('Failed to load image:', this.src);
    });
});

if ('ontouchstart' in window) {
    document.body.classList.add('touch-device');
    
    const touchElements = document.querySelectorAll('a, button, .gallery-item, .feature-card, .spec-card');
    touchElements.forEach(element => {
        element.addEventListener('touchstart', function() {
            this.classList.add('touching');
        }, { passive: true });
        
        element.addEventListener('touchend', function() {
            this.classList.remove('touching');
        }, { passive: true });
    });
}

if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
    });
}