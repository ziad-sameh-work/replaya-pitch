// Initialize GSAP
gsap.registerPlugin(ScrollTrigger);

// DOM Ready
document.addEventListener('DOMContentLoaded', () => {
    // Initialize Lucide Icons
    lucide.createIcons();
    
    initProgressBar();
    initNavDots();
    initHero();
    initWaiting();
    initProblem();
    initScale();
    initSolution();
    initFeatures();
    initStatus();
    initMarket();
    initInvestment();
});

// Progress Bar
function initProgressBar() {
    const progressBar = document.getElementById('progressBar');
    
    window.addEventListener('scroll', () => {
        const windowHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrolled = (window.scrollY / windowHeight) * 100;
        progressBar.style.width = scrolled + '%';
    });
}

// Navigation Dots
function initNavDots() {
    const dots = document.querySelectorAll('.nav-dots .dot');
    const sections = document.querySelectorAll('.section');
    
    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= sectionTop - sectionHeight / 3) {
                current = section.getAttribute('id');
            }
        });
        
        dots.forEach(dot => {
            dot.classList.remove('active');
            if (dot.getAttribute('href') === '#' + current) {
                dot.classList.add('active');
            }
        });
    });
}

// Hero Section
function initHero() {
    const notifications = [
        { app: 'whatsapp', icon: 'W', sender: 'أحمد محمد', message: 'المنتج ده متاح؟' },
        { app: 'instagram', icon: 'I', sender: 'سارة علي', message: 'عايزة أعرف السعر' },
        { app: 'facebook', icon: 'F', sender: 'محمد حسن', message: 'التوصيل كام يوم؟' },
        { app: 'whatsapp', icon: 'W', sender: 'فاطمة أحمد', message: 'فيه خصم؟' },
        { app: 'instagram', icon: 'I', sender: 'عمر سعيد', message: 'عايز أطلب' },
        { app: 'facebook', icon: 'F', sender: 'ليلى حسين', message: 'الألوان المتاحة؟' }
    ];
    
    const container = document.getElementById('notifications');
    
    notifications.forEach((notif, index) => {
        setTimeout(() => {
            const div = document.createElement('div');
            div.className = 'notification';
            div.style.animationDelay = `${index * 0.2}s`;
            div.innerHTML = `
                <div class="notif-icon ${notif.app}">${notif.icon}</div>
                <div class="notif-text">
                    <strong>${notif.sender}</strong>
                    <p>${notif.message}</p>
                </div>
            `;
            container.appendChild(div);
        }, index * 300);
    });
}

// Waiting Section
function initWaiting() {
    ScrollTrigger.create({
        trigger: '#waiting',
        start: 'top center',
        onEnter: () => {
            animateStatCards();
            createLiveChat();
        },
        once: true
    });
}

function animateStatCards() {
    gsap.to('.stat-card', {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: 'power3.out'
    });
    
    document.querySelectorAll('.stat-number').forEach(stat => {
        const target = parseInt(stat.getAttribute('data-target'));
        gsap.to(stat, {
            textContent: target,
            duration: 2,
            ease: 'power2.out',
            snap: { textContent: 1 }
        });
    });
}

function createLiveChat() {
    const messages = [
        { sender: 'عميل 1', text: 'السلام عليكم', avatar: '1' },
        { sender: 'عميل 2', text: 'حد موجود؟', avatar: '2' },
        { sender: 'عميل 3', text: 'محتاج مساعدة', avatar: '3' },
        { sender: 'عميل 4', text: 'هرد امتى؟', avatar: '4' }
    ];
    
    const container = document.getElementById('liveChat');
    
    messages.forEach((msg, index) => {
        setTimeout(() => {
            const div = document.createElement('div');
            div.className = 'chat-message';
            div.innerHTML = `
                <div class="chat-avatar">${msg.avatar}</div>
                <div class="chat-content">
                    <strong>${msg.sender}</strong>
                    <p>${msg.text}</p>
                    <span class="chat-time">10:${10 + index * 5}</span>
                </div>
            `;
            container.appendChild(div);
            
            gsap.to(div, {
                opacity: 1,
                x: 0,
                duration: 0.5,
                ease: 'power2.out',
                onComplete: () => {
                    lucide.createIcons();
                }
            });
        }, index * 500);
    });
}

// Problem Section
function initProblem() {
    gsap.to('.browser-mockup', {
        scrollTrigger: {
            trigger: '#problem',
            start: 'top center'
        },
        opacity: 1,
        scale: 1,
        duration: 1,
        ease: 'back.out(1.7)'
    });
    
    gsap.to('.problem-card', {
        scrollTrigger: {
            trigger: '#problem',
            start: 'top center'
        },
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: 'power3.out'
    });
    
    ScrollTrigger.create({
        trigger: '#problem',
        start: 'top center',
        onEnter: () => {
            document.querySelectorAll('.cost-fill').forEach(fill => {
                const width = fill.getAttribute('data-width');
                fill.style.width = width + '%';
            });
        },
        once: true
    });
}

// Scale Section
function initScale() {
    gsap.to('.stage', {
        scrollTrigger: {
            trigger: '#scale',
            start: 'top center'
        },
        opacity: 1,
        scale: 1,
        duration: 0.8,
        stagger: 0.3,
        ease: 'back.out(1.7)'
    });
}

// Solution Section
function initSolution() {
    const tl = gsap.timeline({
        scrollTrigger: {
            trigger: '#solution',
            start: 'top center'
        }
    });
    
    tl.to('.intro-text', {
        opacity: 1,
        y: 0,
        duration: 0.8
    })
    .to('.brand-reveal', {
        opacity: 1,
        duration: 0.5
    })
    .from('.logo-ar', {
        scale: 0.5,
        opacity: 0,
        duration: 1.2,
        ease: 'back.out(1.7)'
    })
    .to('.logo-animation', {
        opacity: 1,
        duration: 0.5
    })
    .to('.circle-1', { opacity: 1, duration: 0.5 })
    .to('.circle-2', { opacity: 1, duration: 0.5 }, '-=0.3')
    .to('.circle-3', { opacity: 1, duration: 0.5 }, '-=0.3')
    .to('.logo-letter', { opacity: 1, duration: 0.5 }, '-=0.3');
}

// Features Section
function initFeatures() {
    gsap.utils.toArray('.feature-showcase').forEach(feature => {
        gsap.to(feature, {
            scrollTrigger: {
                trigger: feature,
                start: 'top 70%'
            },
            opacity: 1,
            y: 0,
            duration: 1,
            ease: 'power3.out'
        });
    });
}

// Status Section
function initStatus() {
    ScrollTrigger.create({
        trigger: '#status',
        start: 'top center',
        onEnter: () => {
            animateMetrics();
            createRevenueChart();
        },
        once: true
    });
    
    gsap.to('.quick-stat', {
        scrollTrigger: {
            trigger: '.quick-stats',
            start: 'top 70%'
        },
        opacity: 1,
        scale: 1,
        duration: 0.6,
        stagger: 0.1,
        ease: 'back.out(1.7)'
    });
}

function animateMetrics() {
    gsap.to('.metric-card', {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: 'power3.out'
    });
    
    document.querySelectorAll('.metric-value').forEach(metric => {
        const target = metric.getAttribute('data-target');
        if (target) {
            gsap.to(metric, {
                textContent: target,
                duration: 2,
                ease: 'power2.out',
                snap: { textContent: 1 },
                onUpdate: function() {
                    metric.textContent = Math.floor(metric.textContent).toLocaleString('ar-EG');
                }
            });
        }
    });
}

function createRevenueChart() {
    const canvas = document.getElementById('revenueChart');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['شهر 1', 'شهر 2', 'شهر 3'],
            datasets: [{
                data: [12000, 28000, 63000],
                borderColor: '#3b82f6',
                backgroundColor: 'rgba(59, 130, 246, 0.1)',
                borderWidth: 3,
                tension: 0.4,
                fill: true,
                pointRadius: 6,
                pointBackgroundColor: '#3b82f6',
                pointBorderColor: '#fff',
                pointBorderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: false } },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: { color: '#888' },
                    grid: { color: '#2a2a2a' }
                },
                x: {
                    ticks: { color: '#888' },
                    grid: { color: '#2a2a2a' }
                }
            }
        }
    });
}

// Market Section
function initMarket() {
    ScrollTrigger.create({
        trigger: '#market',
        start: 'top center',
        onEnter: () => {
            createBrandsViz();
        },
        once: true
    });
    
    gsap.to('.insight', {
        scrollTrigger: {
            trigger: '.market-insights',
            start: 'top 70%'
        },
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: 'power3.out'
    });
}

function createBrandsViz() {
    const container = document.getElementById('brandsViz');
    const numDots = 100;
    
    for (let i = 0; i < numDots; i++) {
        const dot = document.createElement('div');
        dot.className = 'brand-dot';
        container.appendChild(dot);
        
        gsap.to(dot, {
            opacity: Math.random() * 0.5 + 0.3,
            duration: 0.3,
            delay: i * 0.01,
            ease: 'power2.out'
        });
    }
}

// Investment Section
function initInvestment() {
    gsap.to('.allocation-item', {
        scrollTrigger: {
            trigger: '.allocation',
            start: 'top 70%'
        },
        opacity: 1,
        x: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: 'power3.out',
        onComplete: () => {
            document.querySelectorAll('.allocation-bar .bar-fill').forEach(fill => {
                const width = fill.getAttribute('data-width');
                fill.style.width = width + '%';
            });
        }
    });
    
    gsap.to('.result-card', {
        scrollTrigger: {
            trigger: '.expected-results',
            start: 'top 70%'
        },
        opacity: 1,
        scale: 1,
        duration: 0.8,
        stagger: 0.15,
        ease: 'back.out(1.7)'
    });
}


// ===== ADVANCED INTERACTIONS =====

// Magnetic Effect for Buttons
document.querySelectorAll('.add-btn, .channel, .nav-dots .dot').forEach(element => {
    element.addEventListener('mousemove', (e) => {
        const rect = element.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        
        element.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
    });
    
    element.addEventListener('mouseleave', () => {
        element.style.transform = 'translate(0, 0)';
    });
});

// Ripple Effect
document.querySelectorAll('.add-btn, .channel').forEach(element => {
    element.addEventListener('click', function(e) {
        const ripple = document.createElement('span');
        ripple.classList.add('ripple');
        
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        
        this.appendChild(ripple);
        
        setTimeout(() => ripple.remove(), 600);
    });
});

// Spotlight Effect
document.querySelectorAll('.section').forEach(section => {
    section.addEventListener('mousemove', (e) => {
        const rect = section.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        
        section.style.setProperty('--mouse-x', x + '%');
        section.style.setProperty('--mouse-y', y + '%');
    });
});

// Parallax Effect on Scroll
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    
    document.querySelectorAll('.hero-title .line').forEach((line, index) => {
        const speed = 0.5 + (index * 0.2);
        line.style.transform = `translateY(${scrolled * speed * 0.1}px)`;
    });
    
    document.querySelectorAll('.bg-gradient').forEach(bg => {
        bg.style.transform = `translateY(${scrolled * 0.3}px)`;
    });
});

// Tilt Effect on Cards
document.querySelectorAll('.stat-card, .metric-card, .problem-card').forEach(card => {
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

// Smooth Number Counter with Easing
function animateValue(element, start, end, duration, suffix = '') {
    const range = end - start;
    const increment = range / (duration / 16);
    let current = start;
    
    const timer = setInterval(() => {
        current += increment;
        if ((increment > 0 && current >= end) || (increment < 0 && current <= end)) {
            current = end;
            clearInterval(timer);
        }
        
        const eased = easeOutQuart(current / end);
        element.textContent = Math.floor(eased * end).toLocaleString('ar-EG') + suffix;
    }, 16);
}

function easeOutQuart(x) {
    return 1 - Math.pow(1 - x, 4);
}

// Intersection Observer for Animations
const observerOptions = {
    threshold: 0.2,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animationPlayState = 'running';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('.stat-card, .metric-card, .problem-card, .insight, .result-card').forEach(el => {
    el.style.animationPlayState = 'paused';
    observer.observe(el);
});

// Typing Effect for Text
function typeWriter(element, text, speed = 50) {
    let i = 0;
    element.textContent = '';
    
    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// Particle System
class Particle {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2 + 1;
        this.speedX = Math.random() * 0.5 - 0.25;
        this.speedY = Math.random() * 0.5 - 0.25;
        this.opacity = Math.random() * 0.5 + 0.2;
    }
    
    update() {
        this.x += this.speedX;
        this.y += this.speedY;
        
        if (this.x > this.canvas.width) this.x = 0;
        if (this.x < 0) this.x = this.canvas.width;
        if (this.y > this.canvas.height) this.y = 0;
        if (this.y < 0) this.y = this.canvas.height;
    }
    
    draw() {
        this.ctx.fillStyle = `rgba(59, 130, 246, ${this.opacity})`;
        this.ctx.beginPath();
        this.ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        this.ctx.fill();
    }
}

// Initialize Particles (optional - can be added to specific sections)
function initParticles(sectionId) {
    const section = document.getElementById(sectionId);
    if (!section) return;
    
    const canvas = document.createElement('canvas');
    canvas.style.position = 'absolute';
    canvas.style.top = '0';
    canvas.style.left = '0';
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.pointerEvents = 'none';
    canvas.style.zIndex = '1';
    
    section.style.position = 'relative';
    section.insertBefore(canvas, section.firstChild);
    
    canvas.width = section.offsetWidth;
    canvas.height = section.offsetHeight;
    
    const ctx = canvas.getContext('2d');
    const particles = [];
    
    for (let i = 0; i < 50; i++) {
        particles.push(new Particle(canvas));
    }
    
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        particles.forEach(particle => {
            particle.update();
            particle.draw();
        });
        
        requestAnimationFrame(animate);
    }
    
    animate();
    
    window.addEventListener('resize', () => {
        canvas.width = section.offsetWidth;
        canvas.height = section.offsetHeight;
    });
}

// Cursor Trail Effect
const cursorTrail = [];
const trailLength = 10;

document.addEventListener('mousemove', (e) => {
    cursorTrail.push({ x: e.clientX, y: e.clientY, time: Date.now() });
    
    if (cursorTrail.length > trailLength) {
        cursorTrail.shift();
    }
});

// Smooth Scroll with Easing
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        
        if (target) {
            const targetPosition = target.offsetTop;
            const startPosition = window.pageYOffset;
            const distance = targetPosition - startPosition;
            const duration = 1000;
            let start = null;
            
            function animation(currentTime) {
                if (start === null) start = currentTime;
                const timeElapsed = currentTime - start;
                const run = ease(timeElapsed, startPosition, distance, duration);
                window.scrollTo(0, run);
                if (timeElapsed < duration) requestAnimationFrame(animation);
            }
            
            function ease(t, b, c, d) {
                t /= d / 2;
                if (t < 1) return c / 2 * t * t + b;
                t--;
                return -c / 2 * (t * (t - 2) - 1) + b;
            }
            
            requestAnimationFrame(animation);
        }
    });
});

// Performance Optimization
if ('IntersectionObserver' in window) {
    const lazyImages = document.querySelectorAll('[data-src]');
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                imageObserver.unobserve(img);
            }
        });
    });
    
    lazyImages.forEach(img => imageObserver.observe(img));
}

// Initialize particles on hero section (optional)
// initParticles('hero');

console.log('🚀 Replya Presentation Enhanced - All systems ready!');
