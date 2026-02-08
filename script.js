// Portfolio JavaScript - Enhanced with Theme Toggle, Terminal, Skill Graph & More

document.addEventListener('DOMContentLoaded', function() {
    // Check for WebGL support
    const hasWebGL = (function() {
        try {
            const canvas = document.createElement('canvas');
            return !!(window.WebGLRenderingContext && (canvas.getContext('webgl') || canvas.getContext('experimental-webgl')));
        } catch(e) {
            return false;
        }
    })();

    if (!hasWebGL) {
        document.body.classList.add('webgl-unsupported');
    }

    // Custom Cursor
    initCustomCursor();

    // Kinetic Typography
    initKineticTypography();

    // Scroll Reveal
    initScrollReveal();

    // Terminal
    initTerminal();

    // Skill Graph
    initSkillGraph();

    // Parallax
    initParallax();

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

    // Ambient Background Music Toggle
    initMusicToggle();

    // Go to Start Button
    initGoToStart();

    // Terminal Guide Popup
    initTerminalGuide();

    // Terminal Hint Tooltip
    initTerminalHint();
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

// Custom Cursor - Micro Interaction
function initCustomCursor() {
    // Skip on touch devices
    if (window.matchMedia('(hover: none) and (pointer: coarse)').matches) {
        return;
    }

    const cursor = document.createElement('div');
    cursor.className = 'custom-cursor';
    document.body.appendChild(cursor);

    const dot = document.createElement('div');
    dot.className = 'cursor-dot';
    document.body.appendChild(dot);

    let mouseX = 0, mouseY = 0;
    let cursorX = 0, cursorY = 0;
    let dotX = 0, dotY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    function animateCursor() {
        // Smooth cursor follow
        cursorX += (mouseX - cursorX) * 0.15;
        cursorY += (mouseY - cursorY) * 0.15;
        dotX += (mouseX - dotX) * 0.3;
        dotY += (mouseY - dotY) * 0.3;

        cursor.style.left = cursorX + 'px';
        cursor.style.top = cursorY + 'px';
        dot.style.left = dotX + 'px';
        dot.style.top = dotY + 'px';

        requestAnimationFrame(animateCursor);
    }

    animateCursor();

    // Hover effects
    const interactiveElements = document.querySelectorAll('a, button, .btn, .skill-tag, .project-card, .achievement-card, .certification-card, .stat-card, .timeline-item');

    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => cursor.classList.add('hover'));
        el.addEventListener('mouseleave', () => cursor.classList.remove('hover'));
    });

    // Hide cursor when leaving window
    document.addEventListener('mouseleave', () => {
        cursor.style.opacity = '0';
        dot.style.opacity = '0';
    });

    document.addEventListener('mouseenter', () => {
        cursor.style.opacity = '1';
        dot.style.opacity = '1';
    });
}

// Kinetic Typography
function initKineticTypography() {
    const kineticElements = document.querySelectorAll('.kinetic-text');

    kineticElements.forEach(el => {
        const text = el.getAttribute('data-text') || el.textContent;
        el.setAttribute('data-text', text);
        el.textContent = '';
    });
}

// Scroll Reveal
function initScrollReveal() {
    const revealElements = document.querySelectorAll('[data-scroll-reveal="true"]');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => observer.observe(el));
}

// Terminal Functionality
function initTerminal() {
    const terminalToggle = document.getElementById('terminalToggle');
    const terminalOverlay = document.getElementById('terminalOverlay');
    const terminalClose = document.getElementById('terminalClose');
    const terminalInput = document.getElementById('terminalInput');
    const terminalBody = document.getElementById('terminalBody');

    if (!terminalToggle || !terminalOverlay) return;

    // Commands
    const commands = {
        'about': () => {
            navigateTo('about');
            return 'Navigating to About section...';
        },
        'skills': () => {
            navigateTo('skills');
            return 'Navigating to Skills section...';
        },
        'projects': () => {
            navigateTo('projects');
            return 'Navigating to Projects section...';
        },
        'experience': () => {
            navigateTo('experience');
            return 'Navigating to Experience section...';
        },
        'achievements': () => {
            navigateTo('achievements');
            return 'Navigating to Achievements section...';
        },
        'certifications': () => {
            navigateTo('certifications');
            return 'Navigating to Certifications section...';
        },
        'contact': () => {
            navigateTo('contact');
            return 'Navigating to Contact section...';
        },
        'help': () => null,
        'clear': () => {
            const output = terminalBody.querySelector('.terminal-output');
            if (output) output.remove();
            return 'Terminal cleared';
        },
        'ls': () => {
            return 'about  skills  projects  experience  achievements  contact';
        },
        'whoami': () => {
            return 'visitor@peeyush-portfolio';
        }
    };

    function navigateTo(sectionId) {
        const targetElement = document.querySelector('#' + sectionId);
        if (targetElement) {
            const navHeight = document.querySelector('.navbar').offsetHeight;
            const targetPosition = targetElement.offsetTop - navHeight;
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
        closeTerminal();
    }

    function openTerminal() {
        terminalOverlay.classList.add('active');
        terminalInput.focus();
        document.body.style.overflow = 'hidden';
    }

    function closeTerminal() {
        terminalOverlay.classList.remove('active');
        document.body.style.overflow = '';
    }

    terminalToggle.addEventListener('click', openTerminal);
    terminalClose.addEventListener('click', closeTerminal);

    terminalOverlay.addEventListener('click', (e) => {
        if (e.target === terminalOverlay) closeTerminal();
    });

    // Keyboard shortcut to toggle terminal
    document.addEventListener('keydown', (e) => {
        if (e.key === '`' && e.shiftKey) {
            e.preventDefault();
            if (terminalOverlay.classList.contains('active')) {
                closeTerminal();
            } else {
                openTerminal();
            }
        }
        if (e.key === 'Escape' && terminalOverlay.classList.contains('active')) {
            closeTerminal();
        }
    });

    terminalInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            const command = terminalInput.value.trim().toLowerCase();
            if (!command) return;

            // Add command to output
            addToTerminalOutput(command);

            // Process command
            if (commands[command]) {
                const result = commands[command]();
                if (result !== null) {
                    setTimeout(() => {
                        addToTerminalOutput(result, false);
                    }, 200);
                }
            } else {
                setTimeout(() => {
                    addToTerminalOutput(`Command not found: ${command}. Type 'help' for available commands.`, true);
                }, 200);
            }

            terminalInput.value = '';
        }
    });

    function addToTerminalOutput(text, isError = false) {
        let output = terminalBody.querySelector('.terminal-output');
        if (!output) {
            output = document.createElement('div');
            output.className = 'terminal-output';
            terminalBody.insertBefore(output, terminalBody.querySelector('.terminal-input-line'));
        }

        const line = document.createElement('div');
        line.className = isError ? 'terminal-error' : 'terminal-response';
        line.textContent = text;
        output.appendChild(line);

        terminalBody.scrollTop = terminalBody.scrollHeight;
    }
}

// Skill Graph Visualization
function initSkillGraph() {
    const canvas = document.getElementById('skillGraph');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const infoPanel = document.getElementById('skillInfoPanel');
    const skillTitle = document.getElementById('skillTitle');
    const skillDescription = document.getElementById('skillDescription');

    // Skill data - organized as a network graph
    const skills = {
        nodes: [
            { id: 'core', x: 0, y: 0, radius: 35, color: '#00d4aa', label: 'Core', description: 'Foundation in Computer Science with focus on algorithms, data structures, and system design.' },
            { id: 'cpp', x: -150, y: -80, radius: 22, color: '#00b894', label: 'C++', description: 'Proficient in competitive programming with 1000+ problems solved. Strong understanding of STL and optimization.' },
            { id: 'python', x: 150, y: -80, radius: 25, color: '#00b894', label: 'Python', description: 'Used for machine learning, automation, and data analysis. Familiar with popular libraries.' },
            { id: 'react', x: -120, y: 60, radius: 24, color: '#00b894', label: 'React.js', description: 'Building modern, responsive web applications with hooks, context, and state management.' },
            { id: 'node', x: 0, y: 100, radius: 24, color: '#00b894', label: 'Node.js', description: 'Server-side JavaScript for building scalable network applications and APIs.' },
            { id: 'mongodb', x: 120, y: 60, radius: 22, color: '#00b894', label: 'MongoDB', description: 'NoSQL database design and implementation for flexible, scalable data storage.' },
            { id: 'ml', x: 0, y: -140, radius: 28, color: '#00d4aa', label: 'ML', description: 'Machine learning fundamentals including supervised learning, neural networks, and model evaluation.' },
            { id: 'cp', x: -180, y: 0, radius: 20, color: '#00b894', label: 'CP', description: 'Competitive programming on LeetCode (1850+ rating), Codeforces, and CodeChef.' }
        ],
        connections: [
            ['core', 'cpp'], ['core', 'python'], ['core', 'react'], ['core', 'node'], ['core', 'mongodb'], ['core', 'ml'], ['core', 'cp'],
            ['cpp', 'cp'], ['python', 'ml'], ['react', 'node'], ['node', 'mongodb']
        ]
    };

    let canvasRect, centerX, centerY;
    let hoveredNode = null;
    let animationFrame = 0;

    function resizeCanvas() {
        const container = canvas.parentElement;
        canvas.width = container.offsetWidth;
        canvas.height = container.offsetHeight;
        canvasRect = canvas.getBoundingClientRect();
        centerX = canvas.width / 2;
        centerY = canvas.height / 2;

        // Reposition nodes relative to center
        skills.nodes.forEach(node => {
            node.screenX = centerX + node.x * (canvas.width / 800);
            node.screenY = centerY + node.y * (canvas.height / 600);
        });
    }

    function draw() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Draw connections
        ctx.strokeStyle = 'rgba(0, 212, 170, 0.2)';
        ctx.lineWidth = 1;

        skills.connections.forEach(([fromId, toId]) => {
            const from = skills.nodes.find(n => n.id === fromId);
            const to = skills.nodes.find(n => n.id === toId);
            if (from && to) {
                ctx.beginPath();
                ctx.moveTo(from.screenX, from.screenY);
                ctx.lineTo(to.screenX, to.screenY);
                ctx.stroke();
            }
        });

        // Draw nodes
        skills.nodes.forEach(node => {
            const isHovered = hoveredNode === node;
            const pulseRadius = node.radius + Math.sin(animationFrame * 0.05 + node.x) * 2;

            // Outer glow
            const gradient = ctx.createRadialGradient(
                node.screenX, node.screenY, 0,
                node.screenX, node.screenY, pulseRadius * 1.5
            );
            gradient.addColorStop(0, node.color + '40');
            gradient.addColorStop(1, 'transparent');

            ctx.beginPath();
            ctx.arc(node.screenX, node.screenY, pulseRadius * 1.5, 0, Math.PI * 2);
            ctx.fillStyle = gradient;
            ctx.fill();

            // Main circle
            ctx.beginPath();
            ctx.arc(node.screenX, node.screenY, isHovered ? pulseRadius + 5 : pulseRadius, 0, Math.PI * 2);
            ctx.fillStyle = node.color;
            ctx.fill();

            // Label
            ctx.fillStyle = '#f0f0f5';
            ctx.font = '12px Inter, sans-serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(node.label, node.screenX, node.screenY);
        });

        animationFrame++;
        requestAnimationFrame(draw);
    }

    function handleMouseMove(e) {
        const rect = canvas.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        hoveredNode = null;
        skills.nodes.forEach(node => {
            const dx = x - node.screenX;
            const dy = y - node.screenY;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < node.radius + 10) {
                hoveredNode = node;
            }
        });

        // Update info panel
        if (hoveredNode && infoPanel && skillTitle && skillDescription) {
            infoPanel.classList.add('active');
            skillTitle.textContent = hoveredNode.label;
            skillDescription.textContent = hoveredNode.description;
        } else if (infoPanel) {
            infoPanel.classList.remove('active');
        }
    }

    canvas.addEventListener('mousemove', handleMouseMove);
    canvas.addEventListener('mouseleave', () => {
        hoveredNode = null;
        if (infoPanel) infoPanel.classList.remove('active');
    });

    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();
    draw();
}

// Parallax Effects
function initParallax() {
    const hero = document.querySelector('.hero');
    const hero3DObject = document.getElementById('hero3DObject');
    const particleSphere = document.getElementById('particleSphere');

    if (!hero) return;

    let ticking = false;

    function updateParallax() {
        const scrolled = window.pageYOffset;
        const heroHeight = hero.offsetHeight;

        // Parallax for hero content
        const heroContent = document.querySelector('.hero-content');
        if (heroContent && scrolled < heroHeight) {
            heroContent.style.transform = `translateY(${scrolled * 0.3}px)`;
            heroContent.style.opacity = 1 - (scrolled / heroHeight) * 1.5;
        }

        // Parallax for 3D objects
        if (hero3DObject && scrolled < heroHeight) {
            hero3DObject.style.transform = `translateY(calc(-50% + ${scrolled * 0.15}px)) translateX(${scrolled * 0.05}px)`;
        }

        ticking = false;
    }

    window.addEventListener('scroll', () => {
        if (!ticking) {
            requestAnimationFrame(updateParallax);
            ticking = true;
        }
    });
}

// Ambient Background Music Toggle
function initMusicToggle() {
    const musicToggle = document.getElementById('musicToggle');
    const ambientMusic = document.getElementById("ambientMusic");
    ambientMusic.volume = 0.15;

    let musicStarted = false;

    function startMusicOnce() {
        if (!musicStarted) {
            ambientMusic.play().catch(() => {});
            musicStarted = true;
        }
    }

    // Start music on first user interaction
    document.addEventListener("click", startMusicOnce, { once: true });
    document.addEventListener("scroll", startMusicOnce, { once: true });
    document.addEventListener("keydown", startMusicOnce, { once: true });


    
    if (!musicToggle || !ambientMusic) return;
    
    // Check for saved preference or default to OFF
    const savedMusicState = localStorage.getItem('musicEnabled');
    let isMusicEnabled = savedMusicState === 'true';
    
    // Set initial state
    if (isMusicEnabled) {
        musicToggle.classList.add('active');
    }
    
    // Set volume low and non-distracting
    ambientMusic.volume = 0.15;
    
    // Note: User needs to provide a music file path
    // For demo purposes, we'll set up the toggle functionality
    musicToggle.addEventListener('click', function() {
        isMusicEnabled = !isMusicEnabled;
        
        if (isMusicEnabled) {
            musicToggle.classList.add('active');
            localStorage.setItem('musicEnabled', 'true');
            // Attempt to play (will work once a valid src is set)
            ambientMusic.play().catch(() => {
                console.log('Music file not found. Please add an ambient music file.');
            });
        } else {
            musicToggle.classList.remove('active');
            localStorage.setItem('musicEnabled', 'false');
            ambientMusic.pause();
        }
    });
}

// Go to Start Button
function initGoToStart() {
    const goToStartBtn = document.getElementById('goToStart');
    
    if (!goToStartBtn) return;
    
    // Show/hide button based on scroll position
    function toggleGoToStart() {
        if (window.pageYOffset > 300) {
            goToStartBtn.classList.add('visible');
        } else {
            goToStartBtn.classList.remove('visible');
        }
    }
    
    window.addEventListener('scroll', toggleGoToStart);
    toggleGoToStart(); // Check initial state
    
    // Scroll to top on click
    goToStartBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// Terminal Hint Tooltip (shows once, dismissible)
function initTerminalHint() {
    const terminalHint = document.getElementById('terminalHint');
    const terminalHintDismiss = document.getElementById('terminalHintDismiss');
    const terminalToggle = document.getElementById('terminalToggle');
    
    if (!terminalHint || !terminalHintDismiss) return;
    
    // Check if hint was already dismissed
    const hintDismissed = localStorage.getItem('terminalHintDismissed');
    
    if (hintDismissed !== 'true') {
        // Show hint after a short delay
        setTimeout(() => {
            terminalHint.classList.add('visible');
        }, 2000);
        
        // Dismiss on click
        terminalHintDismiss.addEventListener('click', function() {
            terminalHint.classList.remove('visible');
            localStorage.setItem('terminalHintDismissed', 'true');
        });
        
        // Dismiss when terminal is opened
        if (terminalToggle) {
            terminalToggle.addEventListener('click', function() {
                terminalHint.classList.remove('visible');
                localStorage.setItem('terminalHintDismissed', 'true');
            });
        }
        
        // Auto-dismiss after 8 seconds
        setTimeout(() => {
            terminalHint.classList.remove('visible');
        }, 10000);
    }
}

// Terminal Guide Popup (first visit only)
function initTerminalGuide() {
    const guidePopup = document.getElementById('terminalGuidePopup');
    const guideDismiss = document.getElementById('terminalGuideDismiss');
    
    if (!guidePopup || !guideDismiss) return;
    
    // Check if guide was already dismissed
    const guideDismissed = localStorage.getItem('terminalGuideDismissed');
    
    if (guideDismissed !== 'true') {
        // Show guide after a short delay
        setTimeout(() => {
            guidePopup.classList.add('visible');
        }, 3000);
        
        // Dismiss on click
        guideDismiss.addEventListener('click', function() {
            guidePopup.classList.remove('visible');
            localStorage.setItem('terminalGuideDismissed', 'true');
        });
        
        // Auto-dismiss after 12 seconds
        setTimeout(() => {
            guidePopup.classList.remove('visible');
        }, 15000);
    }
}


document.addEventListener("DOMContentLoaded", () => {
    const popup = document.getElementById("terminalGuidePopup");
    const dismissBtn = document.getElementById("terminalGuideDismiss");

    if (!popup || !dismissBtn) {
        console.warn("Terminal guide elements not found");
        return;
    }

    const seen = localStorage.getItem("terminalGuideSeen");

    if (!seen) {
        popup.style.display = "flex";
        popup.style.opacity = "1";
        popup.style.visibility = "visible";
        popup.style.pointerEvents = "auto";
        popup.style.zIndex = "99999";
    }

    dismissBtn.addEventListener("click", () => {
        popup.style.display = "none";
        localStorage.setItem("terminalGuideSeen", "true");
    });
});

