// Hamburger Menu
const hamburger = document.querySelector('.hamburger');
const navUl = document.querySelector('.nav ul');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navUl.classList.toggle('active');
});

document.querySelectorAll('.nav ul li a').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navUl.classList.remove('active');
    });
});

// Header Shadow on Scroll
window.addEventListener('scroll', () => {
    const header = document.querySelector('.header');
    if (window.scrollY > 100) {
        header.style.boxShadow = '0 5px 30px rgba(46, 204, 113, 0.2)';
    } else {
        header.style.boxShadow = '0 2px 20px rgba(46, 204, 113, 0.1)';
    }
});

// Hero Slider
let currentSlide = 0;
const slides = document.querySelectorAll('.hero-slider .slide');
const totalSlides = slides.length;

function nextSlide() {
    slides[currentSlide].classList.remove('active');
    currentSlide = (currentSlide + 1) % totalSlides;
    slides[currentSlide].classList.add('active');
}

setInterval(nextSlide, 3000);

// Animate on Scroll
const animateOnScroll = () => {
    const sections = document.querySelectorAll('.animate-section');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                
                const slideLeftElements = entry.target.querySelectorAll('.slide-in-left');
                const slideRightElements = entry.target.querySelectorAll('.slide-in-right');
                const zoomElements = entry.target.querySelectorAll('.zoom-in');
                
                setTimeout(() => {
                    slideLeftElements.forEach((el, index) => {
                        setTimeout(() => {
                            el.classList.add('active');
                        }, index * 100);
                    });
                }, 100);
                
                setTimeout(() => {
                    slideRightElements.forEach((el, index) => {
                        setTimeout(() => {
                            el.classList.add('active');
                        }, index * 100);
                    });
                }, 100);
                
                setTimeout(() => {
                    zoomElements.forEach((el, index) => {
                        setTimeout(() => {
                            el.classList.add('active');
                        }, index * 100);
                    });
                }, 100);
            }
        });
    }, {
        threshold: 0.1
    });
    
    sections.forEach(section => {
        observer.observe(section);
    });
};

animateOnScroll();

// Parallax Effect
window.addEventListener('scroll', () => {
    const parallaxSections = document.querySelectorAll('.parallax-section');
    
    parallaxSections.forEach(section => {
        const scrolled = window.pageYOffset;
        const sectionTop = section.offsetTop;
        const parallaxBg = section.querySelector('.parallax-bg');
        
        if (parallaxBg) {
            const speed = 0.5;
            const yPos = -(scrolled - sectionTop) * speed;
            parallaxBg.style.transform = `translateY(${yPos}px)`;
        }
    });
});

// Gallery Modal
const galleryItems = document.querySelectorAll('.gallery-item');
const modal = document.getElementById('galleryModal');
const modalImage = document.getElementById('modalImage');
const closeModal = document.querySelector('.close-modal');

galleryItems.forEach(item => {
    item.addEventListener('click', () => {
        const imgSrc = item.querySelector('img').src;
        modalImage.src = imgSrc;
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    });
});

closeModal.addEventListener('click', () => {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
});

modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
});

// WhatsApp Float Button - Enhanced with Hover Effect
const whatsappFloat = document.getElementById('whatsappFloat');
let whatsappHoverTimeout;

whatsappFloat.addEventListener('mouseenter', () => {
    clearTimeout(whatsappHoverTimeout);
    whatsappFloat.classList.add('expanded');
});

whatsappFloat.addEventListener('mouseleave', () => {
    whatsappHoverTimeout = setTimeout(() => {
        whatsappFloat.classList.remove('expanded');
    }, 300);
});

// WhatsApp Float Button Click
whatsappFloat.addEventListener('click', (e) => {
    e.preventDefault();
    const phoneNumber = '6281234567890';
    const message = 'Halo, saya tertarik dengan Griya Mulia Cisauk. Mohon informasi lebih lanjut.';
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
});

// Brochure Modal
const downloadBrochureBtn = document.getElementById('downloadBrochureBtn');
const brochureModal = document.getElementById('brochureModal');
const closeBrochureModal = document.getElementById('closeBrochureModal');
const brochureOptions = document.querySelectorAll('.brochure-option');

downloadBrochureBtn.addEventListener('click', (e) => {
    e.preventDefault();
    brochureModal.style.display = 'block';
    document.body.style.overflow = 'hidden';
});

closeBrochureModal.addEventListener('click', () => {
    brochureModal.style.display = 'none';
    document.body.style.overflow = 'auto';
});

brochureModal.addEventListener('click', (e) => {
    if (e.target === brochureModal) {
        brochureModal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
});

// Handle Brochure Download
brochureOptions.forEach(option => {
    const downloadBtn = option.querySelector('.download-btn');
    
    downloadBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const fileName = option.getAttribute('data-file');
        
        // Create a temporary link element
        const link = document.createElement('a');
        link.href = `brochures/${fileName}`;
        link.download = fileName;
        link.style.display = 'none';
        
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        
        // Show success message
        const originalText = downloadBtn.innerHTML;
        downloadBtn.innerHTML = '<i class="fas fa-check"></i> Berhasil!';
        downloadBtn.style.background = '#27ae60';
        
        setTimeout(() => {
            downloadBtn.innerHTML = originalText;
            downloadBtn.style.background = '';
        }, 2000);
    });
    
    // Make the entire card clickable
    option.addEventListener('click', () => {
        downloadBtn.click();
    });
});

// Video Controls
const video = document.getElementById('propertyVideo');
const playPauseBtn = document.getElementById('playPauseBtn');
const progressBar = document.querySelector('.progress-bar');
const progress = document.querySelector('.progress');
const timeDisplay = document.querySelector('.time');

playPauseBtn.addEventListener('click', () => {
    if (video.paused) {
        video.play();
        playPauseBtn.innerHTML = '<i class="fas fa-pause"></i>';
    } else {
        video.pause();
        playPauseBtn.innerHTML = '<i class="fas fa-play"></i>';
    }
});

video.addEventListener('timeupdate', () => {
    const percentage = (video.currentTime / video.duration) * 100;
    progress.style.width = percentage + '%';
    
    const currentMinutes = Math.floor(video.currentTime / 60);
    const currentSeconds = Math.floor(video.currentTime % 60);
    const durationMinutes = Math.floor(video.duration / 60);
    const durationSeconds = Math.floor(video.duration % 60);
    
    timeDisplay.textContent = `${currentMinutes}:${currentSeconds.toString().padStart(2, '0')} / ${durationMinutes}:${durationSeconds.toString().padStart(2, '0')}`;
});

progressBar.addEventListener('click', (e) => {
    const rect = progressBar.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const percentage = (clickX / rect.width);
    video.currentTime = percentage * video.duration;
});

video.addEventListener('ended', () => {
    playPauseBtn.innerHTML = '<i class="fas fa-play"></i>';
});

// Map Click
const mapOverlay = document.getElementById('mapOverlay');
const mapContainer = document.querySelector('.map-3d');

mapContainer.addEventListener('click', () => {
    window.open('https://www.google.com/maps/dir//Jl.+Padat+Karya,+Cisauk,+Kec.+Cisauk,+Kabupaten+Tangerang,+Banten+15341', '_blank');
});

// Smooth Scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const headerHeight = document.querySelector('.header').offsetHeight;
            const targetPosition = target.offsetTop - headerHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// 3D Card Effect
const cards3d = document.querySelectorAll('.card-3d, .spec-3d, .contact-3d, .image-3d, .reason-3d, .recommendation-3d');

cards3d.forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 10;
        const rotateY = (centerX - x) / 10;
        
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
    });
});

// Gallery Images 3D Effect
const galleryImages = document.querySelectorAll('.gallery-item img');

galleryImages.forEach(img => {
    img.parentElement.addEventListener('mousemove', (e) => {
        const rect = img.parentElement.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 20;
        const rotateY = (centerX - x) / 20;
        
        img.style.transform = `scale(1.1) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });
    
    img.parentElement.addEventListener('mouseleave', () => {
        img.style.transform = 'scale(1) rotateX(0) rotateY(0)';
    });
});

// Recommendation Cards Click
const recommendationCards = document.querySelectorAll('.recommendation-3d');

recommendationCards.forEach(card => {
    card.addEventListener('click', () => {
        const title = card.querySelector('h3').textContent;
        
        const urls = {
            'Myza BSD City': 'https://example.com/myza-bsd',
            'Suvarna Sutera': 'https://example.com/suvarna-sutera',
            'Vanya Avenue': 'https://example.com/vanya-avenue'
        };
        
        if (urls[title]) {
            window.open(urls[title], '_blank');
        }
    });
});

// Page Load Animation
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 1s ease';
        document.body.style.opacity = '1';
    }, 100);
});

// Lazy Loading Images
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src || img.src;
                img.classList.add('loaded');
                observer.unobserve(img);
            }
        });
    });
    
    document.querySelectorAll('img').forEach(img => {
        imageObserver.observe(img);
    });
}

// Scroll Progress Bar
const createScrollProgress = () => {
    const progressBar = document.createElement('div');
    progressBar.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        height: 3px;
        background: linear-gradient(90deg, #2ecc71, #1abc9c);
        z-index: 10000;
        transition: width 0.1s ease;
    `;
    document.body.appendChild(progressBar);
    
    window.addEventListener('scroll', () => {
        const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrolled = (window.pageYOffset / scrollHeight) * 100;
        progressBar.style.width = scrolled + '%';
    });
};

createScrollProgress();

// Staggered Animation Delay
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll('.slide-in-left, .slide-in-right, .zoom-in');
    
    animatedElements.forEach((element, index) => {
        element.style.transitionDelay = `${index * 0.1}s`;
    });
});

// Debounce Function
const debounce = (func, wait) => {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
};

const optimizedScroll = debounce(() => {
    // Optimized scroll handler
}, 10);

window.addEventListener('scroll', optimizedScroll);

// Close modals with Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        if (modal.style.display === 'block') {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
        if (brochureModal.style.display === 'block') {
            brochureModal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    }
});

console.log('Griya Mulia Cisauk Website Loaded Successfully!');