// Portfolio JavaScript - Enhanced with Theme Toggle & 3D Visuals

document.addEventListener('DOMContentLoaded', function() {
    // Theme Toggle Functionality
    const themeToggle = document.getElementById('themeToggle');
    const body = document.body;
    
    // Check for saved theme or default to dark
    const savedTheme = localStorage.getItem('theme') || 'dark';
    body.setAttribute('data-theme', savedTheme);
    
    themeToggle.addEventListener('click', function() {
        const currentTheme = body.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        body.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        
        // Update Three.js colors for the new theme
        if (window.particleSphere) {
            updateParticleColors(newTheme);
        }
    });

    // Mobile Navigation Toggle
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');

    navToggle.addEventListener('click', function() {
        navMenu.classList.toggle('active');
        
        const spans = navToggle.querySelectorAll('span');
        spans.forEach(span => span.classList.toggle('active'));
    });

    // Close menu when clicking a link
    const navLinks = document.querySelectorAll('.nav-menu a');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navMenu.classList.remove('active');
        });
    });

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                const navHeight = document.querySelector('.navbar').offsetHeight;
                const targetPosition = targetElement.offsetTop - navHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Scroll animations using Intersection Observer
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const animateElements = document.querySelectorAll('.skill-category, .project-card, .timeline-item, .achievement-card, .certification-card, .stat-card');
    animateElements.forEach(el => {
        el.classList.add('fade-in');
        observer.observe(el);
    });

    // Navbar background on scroll
    const navbar = document.querySelector('.navbar');
    let lastScroll = 0;

    window.addEventListener('scroll', function() {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 50) {
            navbar.style.background = body.getAttribute('data-theme') === 'dark' 
                ? 'rgba(10, 10, 15, 0.98)' 
                : 'rgba(255, 255, 255, 0.98)';
            navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.15)';
        } else {
            navbar.style.background = body.getAttribute('data-theme') === 'dark' 
                ? 'rgba(10, 10, 15, 0.95)' 
                : 'rgba(255, 255, 255, 0.95)';
            navbar.style.boxShadow = 'none';
        }
        
        lastScroll = currentScroll;
    });

    // Active navigation link highlighting
    const sections = document.querySelectorAll('section[id]');
    const navLinksForHighlight = document.querySelectorAll('.nav-menu a');

    window.addEventListener('scroll', function() {
        const scrollPosition = window.pageYOffset + navbar.offsetHeight + 100;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');

            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                navLinksForHighlight.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === '#' + sectionId) {
                        link.classList.add('active');
                    }
                });
            }
        });
    });

    // Contact form handling
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const formData = new FormData(this);
            const data = {};
            formData.forEach((value, key) => {
                data[key] = value;
            });

            const subject = encodeURIComponent(data.subject);
            const body = encodeURIComponent(`Hi Peeyush,\n\n${data.message}\n\nBest regards,\n${data.name}\n${data.email}`);
            const mailtoLink = `mailto:peeyushgupta609@gmail.com?subject=${subject}&body=${body}`;
            
            window.location.href = mailtoLink;
            showNotification('Message ready! Your email client will open to send the message.');
            this.reset();
        });
    }

    // Notification function
    function showNotification(message) {
        const notification = document.createElement('div');
        notification.className = 'notification';
        notification.textContent = message;
        notification.style.cssText = `
            position: fixed;
            bottom: 30px;
            right: 30px;
            background: #00d4aa;
            color: #0a0a0f;
            padding: 16px 24px;
            border-radius: 8px;
            font-weight: 500;
            box-shadow: 0 10px 30px rgba(0, 212, 170, 0.3);
            z-index: 10000;
            animation: slideIn 0.3s ease forwards;
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease forwards';
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        }, 4000);
    }

    // Add notification animations
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from { transform: translateX(100px); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
        @keyframes slideOut {
            from { transform: translateX(0); opacity: 1; }
            to { transform: translateX(100px); opacity: 0; }
        }
    `;
    document.head.appendChild(style);

    // Counter animation for stats
    const statNumbers = document.querySelectorAll('.stat-number');
    
    const counterObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = entry.target;
                const finalValue = target.textContent;
                
                if (finalValue.includes('+')) {
                    const number = parseInt(finalValue);
                    animateCounter(target, 0, number, 2000, '+');
                } else if (finalValue.includes('.')) {
                    const number = parseFloat(finalValue);
                    animateCounter(target, 0, number, 2000, '', true);
                }
                
                counterObserver.unobserve(target);
            }
        });
    }, { threshold: 0.5 });

    statNumbers.forEach(stat => {
        counterObserver.observe(stat);
    });

    function animateCounter(element, start, end, duration, suffix = '', isDecimal = false) {
        const startTime = performance.now();
        
        function update(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const easeOutQuart = 1 - Math.pow(1 - progress, 4);
            
            let current;
            if (isDecimal) {
                current = start + (end - start) * easeOutQuart;
                element.textContent = current.toFixed(2) + suffix;
            } else {
                current = Math.floor(start + (end - start) * easeOutQuart);
                element.textContent = current + suffix;
            }
            
            if (progress < 1) {
                requestAnimationFrame(update);
            }
        }
        
        requestAnimationFrame(update);
    }

    // Typing effect for hero
    const heroRole = document.querySelector('.hero-role');
    if (heroRole) {
        const roles = ['B.Tech Computer Science Engineer', 'Software Developer', 'ML Enthusiast', 'Competitive Programmer'];
        let roleIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        let currentRole = roles[0];

        function typeEffect() {
            if (isDeleting) {
                heroRole.textContent = currentRole.substring(0, charIndex - 1);
                charIndex--;
            } else {
                heroRole.textContent = currentRole.substring(0, charIndex + 1);
                charIndex++;
            }

            let typeSpeed = isDeleting ? 50 : 100;

            if (!isDeleting && charIndex === currentRole.length) {
                typeSpeed = 2000;
                isDeleting = true;
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                roleIndex = (roleIndex + 1) % roles.length;
                currentRole = roles[roleIndex];
                typeSpeed = 500;
            }

            setTimeout(typeEffect, typeSpeed);
        }

        setTimeout(typeEffect, 3000);
    }

    // Parallax effect for hero
    window.addEventListener('scroll', function() {
        const hero = document.querySelector('.hero');
        const scrolled = window.pageYOffset;
        
        if (scrolled < window.innerHeight) {
            hero.style.backgroundPositionY = scrolled * 0.3 + 'px';
        }
    });

    // 3D Particle Sphere using Three.js
    initParticleSphere();
});

// Three.js Particle Sphere
function initParticleSphere() {
    const canvas = document.getElementById('particleSphere');
    if (!canvas || typeof THREE === 'undefined') return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ 
        canvas: canvas, 
        alpha: true,
        antialias: true 
    });

    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    // Create particle sphere
    const particleCount = 800;
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const sizes = new Float32Array(particleCount);

    const radius = 8;
    const theme = document.body.getAttribute('data-theme') || 'dark';

    for (let i = 0; i < particleCount; i++) {
        // Spherical distribution
        const phi = Math.acos(-1 + (2 * i) / particleCount);
        const theta = Math.sqrt(particleCount * Math.PI) * phi;

        positions[i * 3] = radius * Math.cos(theta) * Math.sin(phi);
        positions[i * 3 + 1] = radius * Math.sin(theta) * Math.sin(phi);
        positions[i * 3 + 2] = radius * Math.cos(phi);

        // Colors based on theme
        if (theme === 'dark') {
            colors[i * 3] = 0; // R
            colors[i * 3 + 1] = 0.83; // G
            colors[i * 3 + 2] = 0.67; // B (teal)
        } else {
            colors[i * 3] = 0; // R
            colors[i * 3 + 1] = 0.53; // G
            colors[i * 3 + 2] = 0.42; // B (darker teal)
        }

        sizes[i] = Math.random() * 3 + 1;
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1));

    // Shader material for particles
    const vertexShader = `
        attribute float size;
        attribute vec3 color;
        varying vec3 vColor;
        void main() {
            vColor = color;
            vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
            gl_PointSize = size * (300.0 / -mvPosition.z);
            gl_Position = projectionMatrix * mvPosition;
        }
    `;

    const fragmentShader = `
        varying vec3 vColor;
        void main() {
            float dist = length(gl_PointCoord - vec2(0.5));
            if (dist > 0.5) discard;
            float alpha = 1.0 - smoothstep(0.3, 0.5, dist);
            gl_FragColor = vec4(vColor, alpha * 0.8);
        }
    `;

    const material = new THREE.ShaderMaterial({
        vertexShader,
        fragmentShader,
        transparent: true,
        vertexColors: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false
    });

    const particles = new THREE.Points(geometry, material);
    scene.add(particles);

    // Add connecting lines
    const lineGeometry = new THREE.BufferGeometry();
    const linePositions = new Float32Array(particleCount * 3 * 2);
    const lineMaterial = new THREE.LineBasicMaterial({
        color: theme === 'dark' ? 0x00d4aa : 0x00886a,
        transparent: true,
        opacity: 0.15
    });

    lineGeometry.setAttribute('position', new THREE.BufferAttribute(linePositions, 3));

    const lines = new THREE.LineSegments(lineGeometry, lineMaterial);
    scene.add(lines);

    camera.position.z = 20;

    // Mouse interaction
    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = (e.clientX / window.innerWidth) * 2 - 1;
        mouseY = -(e.clientY / window.innerHeight) * 2 + 1;
    });

    // Animation loop
    let frame = 0;
    function animate() {
        requestAnimationFrame(animate);
        frame++;

        targetX = mouseX * 0.5;
        targetY = mouseY * 0.5;

        // Smooth rotation based on mouse
        particles.rotation.y += 0.002;
        particles.rotation.x += (targetY - particles.rotation.x) * 0.02;
        particles.rotation.y += (targetX - particles.rotation.y) * 0.02;

        // Update connecting lines
        const pos = particles.geometry.attributes.position.array;
        const linePos = lineGeometry.attributes.position.array;
        let lineIndex = 0;

        for (let i = 0; i < particleCount; i++) {
            for (let j = i + 1; j < particleCount; j++) {
                const dx = pos[i * 3] - pos[j * 3];
                const dy = pos[i * 3 + 1] - pos[j * 3 + 1];
                const dz = pos[i * 3 + 2] - pos[j * 3 + 2];
                const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);

                if (dist < 3) {
                    linePos[lineIndex++] = pos[i * 3];
                    linePos[lineIndex++] = pos[i * 3 + 1];
                    linePos[lineIndex++] = pos[i * 3 + 2];
                    linePos[lineIndex++] = pos[j * 3];
                    linePos[lineIndex++] = pos[j * 3 + 1];
                    linePos[lineIndex++] = pos[j * 3 + 2];
                }
            }
        }

        lineGeometry.setDrawRange(0, lineIndex);
        lineGeometry.attributes.position.needsUpdate = true;

        // Pulse effect
        const time = Date.now() * 0.001;
        particles.material.opacity = 0.5 + Math.sin(time * 2) * 0.2;

        renderer.render(scene, camera);
    }

    animate();

    // Handle resize
    window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    });

    // Store reference for theme updates
    window.particleSphere = { particles, lines, scene, renderer };
}

// Update particle colors on theme change
function updateParticleColors(theme) {
    if (!window.particleSphere) return;

    const { particles, lines } = window.particleSphere;
    const colors = particles.geometry.attributes.color.array;

    for (let i = 0; i < colors.length / 3; i++) {
        if (theme === 'dark') {
            colors[i * 3] = 0;
            colors[i * 3 + 1] = 0.83;
            colors[i * 3 + 2] = 0.67;
        } else {
            colors[i * 3] = 0;
            colors[i * 3 + 1] = 0.53;
            colors[i * 3 + 2] = 0.42;
        }
    }

    particles.geometry.attributes.color.needsUpdate = true;
    lines.material.color.setHex(theme === 'dark' ? 0x00d4aa : 0x00886a);
}
