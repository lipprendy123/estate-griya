const mobileMenuToggle = document.getElementById('mobileMenuToggle');
const navMenu = document.getElementById('navMenu');

mobileMenuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    
    const spans = mobileMenuToggle.querySelectorAll('span');
    spans[0].style.transform = navMenu.classList.contains('active') 
        ? 'rotate(45deg) translateY(10px)' 
        : 'none';
    spans[1].style.opacity = navMenu.classList.contains('active') ? '0' : '1';
    spans[2].style.transform = navMenu.classList.contains('active') 
        ? 'rotate(-45deg) translateY(-10px)' 
        : 'none';
});

navMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        const spans = mobileMenuToggle.querySelectorAll('span');
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
    });
});

let lastScroll = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll <= 0) {
        navbar.style.boxShadow = '0 10px 40px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.boxShadow = '0 10px 40px rgba(0, 0, 0, 0.2)';
    }
    
    lastScroll = currentScroll;
});

const slides = document.querySelectorAll('.slide');
let currentSlide = 0;

function showSlide(index) {
    slides.forEach((slide, i) => {
        slide.classList.remove('active');
        if (i === index) {
            slide.classList.add('active');
        }
    });
}

function nextSlide() {
    currentSlide = (currentSlide + 1) % slides.length;
    showSlide(currentSlide);
}

setInterval(nextSlide, 3000);

function parallaxEffect() {
    const parallaxSections = document.querySelectorAll('.parallax-section');
    
    parallaxSections.forEach(section => {
        const scrolled = window.pageYOffset;
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        
        if (scrolled > sectionTop - window.innerHeight && scrolled < sectionTop + sectionHeight) {
            const parallaxValue = (scrolled - sectionTop) * 0.5;
            section.style.backgroundPositionY = `${parallaxValue}px`;
        }
    });
}

window.addEventListener('scroll', parallaxEffect);

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const animateOnScroll = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            
            if (entry.target.classList.contains('slide-in-left')) {
                entry.target.style.animation = 'slideInLeft 1s ease forwards';
            } else if (entry.target.classList.contains('slide-in-right')) {
                entry.target.style.animation = 'slideInRight 1s ease forwards';
            } else if (entry.target.classList.contains('zoom-in')) {
                entry.target.style.animation = 'zoomIn 1s ease forwards';
            }
            
            animateOnScroll.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('.slide-in-left, .slide-in-right, .zoom-in').forEach(element => {
    element.style.opacity = '0';
    animateOnScroll.observe(element);
});

const galleryItems = document.querySelectorAll('.gallery-item');
const galleryModal = document.getElementById('galleryModal');
const modalImage = document.getElementById('modalImage');
const closeModal = document.querySelector('.close-modal');

galleryItems.forEach(item => {
    item.addEventListener('click', () => {
        const imageSrc = item.getAttribute('data-image');
        modalImage.src = imageSrc;
        galleryModal.classList.add('active');
        document.body.style.overflow = 'hidden';
        
        let rotateY = 0;
        const rotateInterval = setInterval(() => {
            rotateY += 2;
            modalImage.style.transform = `perspective(1000px) rotateY(${rotateY}deg)`;
            if (rotateY >= 360) {
                rotateY = 0;
            }
        }, 20);

        modalImage.dataset.rotateInterval = rotateInterval;
    });
});

closeModal.addEventListener('click', () => {
    galleryModal.classList.remove('active');
    document.body.style.overflow = 'auto';
    
    if (modalImage.dataset.rotateInterval) {
        clearInterval(modalImage.dataset.rotateInterval);
    }
    modalImage.style.transform = 'perspective(1000px) rotateY(0deg)';
});

galleryModal.addEventListener('click', (e) => {
    if (e.target === galleryModal) {
        galleryModal.classList.remove('active');
        document.body.style.overflow = 'auto';
 
        if (modalImage.dataset.rotateInterval) {
            clearInterval(modalImage.dataset.rotateInterval);
        }
        modalImage.style.transform = 'perspective(1000px) rotateY(0deg)';
    }
});

const video = document.getElementById('propertyVideo');
const videoPlayBtn = document.getElementById('videoPlayBtn');

videoPlayBtn.addEventListener('click', () => {
    if (video.paused) {
        video.play();
        videoPlayBtn.innerHTML = '<i class="fas fa-pause"></i>';
        videoPlayBtn.classList.add('playing');
    } else {
        video.pause();
        videoPlayBtn.innerHTML = '<i class="fas fa-play"></i>';
        videoPlayBtn.classList.remove('playing');
    }
});

video.addEventListener('play', () => {
    videoPlayBtn.style.opacity = '0';
    videoPlayBtn.style.pointerEvents = 'none';
});

video.addEventListener('pause', () => {
    videoPlayBtn.style.opacity = '1';
    videoPlayBtn.style.pointerEvents = 'auto';
});

video.addEventListener('ended', () => {
    videoPlayBtn.innerHTML = '<i class="fas fa-play"></i>';
    videoPlayBtn.classList.remove('playing');
    videoPlayBtn.style.opacity = '1';
    videoPlayBtn.style.pointerEvents = 'auto';
});

video.addEventListener('click', () => {
    if (video.paused) {
        video.play();
        videoPlayBtn.innerHTML = '<i class="fas fa-pause"></i>';
        videoPlayBtn.classList.add('playing');
    } else {
        video.pause();
        videoPlayBtn.innerHTML = '<i class="fas fa-play"></i>';
        videoPlayBtn.classList.remove('playing');
    }
});

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const navbarHeight = navbar.offsetHeight;
            const targetPosition = target.offsetTop - navbarHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

const cards = document.querySelectorAll('.spec-card, .feature-card, .contact-card');

cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 10;
        const rotateY = (centerX - x) / 10;
        
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px) scale(1.05)`;
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0) scale(1)';
    });
});

const lazyImages = document.querySelectorAll('img[data-src]');

const lazyLoad = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const img = entry.target;
            img.src = img.dataset.src;
            img.removeAttribute('data-src');
            lazyLoad.unobserve(img);
        }
    });
});

lazyImages.forEach(img => lazyLoad.observe(img));

const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const counter = entry.target;
            const text = counter.textContent;
            
            const match = text.match(/\d+/);
            if (match) {
                const finalNumber = parseInt(match[0]);
                let currentNumber = 0;
                const increment = finalNumber / 50;
                
                const updateCounter = setInterval(() => {
                    currentNumber += increment;
                    if (currentNumber >= finalNumber) {
                        counter.textContent = text;
                        clearInterval(updateCounter);
                    } else {
                        const newText = text.replace(/\d+/, Math.floor(currentNumber));
                        counter.textContent = newText;
                    }
                }, 30);
            }
            
            counterObserver.unobserve(counter);
        }
    });
}, { threshold: 0.5 });

document.querySelectorAll('.spec-value').forEach(counter => {
    counterObserver.observe(counter);
});

window.addEventListener('load', () => {
    document.body.classList.add('loaded');
});

document.addEventListener('keydown', (e) => {
    if (galleryModal.classList.contains('active')) {
        if (e.key === 'Escape') {
            closeModal.click();
        }
    }
});

const sections = document.querySelectorAll('section');
const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, { threshold: 0.1 });

sections.forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(50px)';
    section.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
    sectionObserver.observe(section);
});

// Add floating animation to WhatsApp button on scroll
let lastWhatsappScroll = 0;
const whatsappButton = document.querySelector('.whatsapp-float');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > lastWhatsappScroll) {
        whatsappButton.style.transform = 'translateY(0) scale(1)';
    } else {
        whatsappButton.style.transform = 'translateY(-10px) scale(1.1)';
    }
    
    lastWhatsappScroll = currentScroll;
});

const buttons = document.querySelectorAll('.cta-button, .map-button, .video-play-btn');

buttons.forEach(button => {
    button.addEventListener('click', function(e) {
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.classList.add('ripple');
        
        this.appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
    });
});

const style = document.createElement('style');
style.textContent = `
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.6);
        transform: scale(0);
        animation: rippleEffect 0.6s ease-out;
        pointer-events: none;
    }
    
    @keyframes rippleEffect {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
    
    .cta-button, .map-button, .video-play-btn {
        position: relative;
        overflow: hidden;
    }
`;
document.head.appendChild(style);

function throttle(func, delay) {
    let lastCall = 0;
    return function(...args) {
        const now = new Date().getTime();
        if (now - lastCall < delay) {
            return;
        }
        lastCall = now;
        return func(...args);
    };
}

window.addEventListener('scroll', throttle(() => {
    parallaxEffect();
}, 16)); 

console.log('Griya Mulia Cisauk - Website Loaded Successfully ✓');