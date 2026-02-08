// Smooth scroll animation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// Intersection Observer dla animacji scrollu
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 0.6s ease-out forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Obserwuj feature cardy
document.querySelectorAll('.feature-card').forEach(card => {
    card.style.opacity = '0';
    observer.observe(card);
});

// Animacja Counter dla statystyk
const stats = document.querySelectorAll('.stat-number');
let hasAnimated = false;

const statsObserver = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting && !hasAnimated) {
            hasAnimated = true;
            animateCounters();
        }
    });
}, { threshold: 0.5 });

document.querySelector('.stats')?.forEach(el => statsObserver.observe(el)) || statsObserver.observe(document.querySelector('.stats'));

function animateCounters() {
    stats.forEach(stat => {
        const target = parseInt(stat.innerText);
        const increment = target / 50;
        let current = 0;

        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                stat.innerText = stat.innerText;
                clearInterval(timer);
            } else {
                if (stat.innerText.includes('%')) {
                    stat.innerText = Math.floor(current) + '%';
                } else if (stat.innerText.includes('+')) {
                    stat.innerText = Math.floor(current) + '+';
                } else {
                    stat.innerText = Math.floor(current) + '+';
                }
            }
        }, 30);
    });
}

// Particle effect na kliknięcie CTA button
const ctaButton = document.querySelector('.cta-button');
ctaButton.addEventListener('click', function(e) {
    const rect = this.getBoundingClientRect();
    createParticles(rect.left + rect.width / 2, rect.top + rect.height / 2);
    
    // Copy server IP to clipboard
    navigator.clipboard.writeText('play.skymc.pl');
    
    // Show notification
    const notification = document.createElement('div');
    notification.innerText = 'Server IP copied to clipboard!';
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: linear-gradient(135deg, #5b21b6, #ec4899);
        color: white;
        padding: 1rem 2rem;
        border-radius: 50px;
        animation: slideIn 0.3s ease-out;
        z-index: 10000;
    `;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-out';
        setTimeout(() => notification.remove(), 300);
    }, 2000);
});

function createParticles(x, y) {
    for (let i = 0; i < 5; i++) {
        const particle = document.createElement('div');
        const size = Math.random() * 10 + 5;
        particle.style.cssText = `
            position: fixed;
            left: ${x}px;
            top: ${y}px;
            width: ${size}px;
            height: ${size}px;
            background: linear-gradient(135deg, #5b21b6, #ec4899);
            border-radius: 50%;
            pointer-events: none;
            z-index: 9999;
            animation: particleFloat 1s ease-out forwards;
        `;
        
        document.body.appendChild(particle);
        
        const angle = (Math.PI * 2 * i) / 5;
        const velocity = 5 + Math.random() * 5;
        const vx = Math.cos(angle) * velocity;
        const vy = Math.sin(angle) * velocity;
        
        let tx = 0, ty = 0;
        const animate = () => {
            tx += vx;
            ty += vy;
            ty += 0.1; // gravity
            
            particle.style.transform = `translate(${tx}px, ${ty}px)`;
            
            if (particle.offsetParent) {
                requestAnimationFrame(animate);
            }
        };
        animate();
        
        setTimeout(() => particle.remove(), 1000);
    }
}

// Parallax effect na hero section
window.addEventListener('scroll', () => {
    const hero = document.querySelector('.hero');
    const stars = document.querySelector('.stars');
    
    if (hero && window.scrollY < window.innerHeight) {
        const offset = window.scrollY * 0.5;
        stars.style.transform = `translateY(${offset}px)`;
    }
});

// Animacja dla step cards
const steps = document.querySelectorAll('.step');
steps.forEach((step, index) => {
    step.style.opacity = '0';
    step.style.animation = `slideInFromLeft 0.6s ease-out ${index * 0.1}s forwards`;
});

// Add CSS keyframes dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
    
    @keyframes particleFloat {
        to {
            opacity: 0;
        }
    }
    
    @keyframes slideInFromLeft {
        from {
            opacity: 0;
            transform: translateX(-30px);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }
`;
document.head.appendChild(style);

// Add hover effect na feature cards
document.querySelectorAll('.feature-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transition = 'all 0.3s ease';
    });
});

// Lightbox effect na logo w hero
const heroLogo = document.querySelector('.hero-logo');
heroLogo?.addEventListener('click', function() {
    openLightbox(this.src);
});

function openLightbox(src) {
    const lightbox = document.createElement('div');
    lightbox.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.9);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10000;
        animation: fadeIn 0.3s ease-out;
        cursor: pointer;
    `;
    
    const img = document.createElement('img');
    img.src = src;
    img.style.cssText = `
        max-width: 90%;
        max-height: 90%;
        border-radius: 15px;
        animation: zoomIn 0.3s ease-out;
    `;
    
    lightbox.appendChild(img);
    lightbox.addEventListener('click', () => {
        lightbox.style.animation = 'fadeOut 0.3s ease-out';
        setTimeout(() => lightbox.remove(), 300);
    });
    
    document.body.appendChild(lightbox);
}

// Responsive menu toggle (dla mobilnych)
const createMobileMenu = () => {
    const navbar = document.querySelector('.navbar');
    const navLinks = document.querySelector('.nav-links');
    
    if (window.innerWidth <= 768) {
        if (!document.querySelector('.menu-toggle')) {
            const menuToggle = document.createElement('button');
            menuToggle.className = 'menu-toggle';
            menuToggle.innerHTML = '☰';
            menuToggle.style.cssText = `
                background: none;
                border: none;
                color: white;
                font-size: 1.5rem;
                cursor: pointer;
                display: none;
            `;
            
            navbar.querySelector('.container').appendChild(menuToggle);
        }
    }
};

window.addEventListener('resize', createMobileMenu);
createMobileMenu();

// Add animations na page load
window.addEventListener('load', () => {
    document.querySelector('body').style.animation = 'fadeIn 0.5s ease-out';
});

console.log('🎮 SkyMC website loaded successfully!');
