/* ============================================
   PEEYUSH GUPTA - PORTFOLIO INTERACTIONS
   Editorial Light Theme - All Functions Intact
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
    // Initialize all components
    initLoadingScreen();
    initCustomCursor();
    initCursorLight();
    initHeroCanvas();
    initNavigation();
    initTerminal();
    initSoundToggle();
    initScrollReveal();
    initKeyboardShortcuts();
});

/* ============================================
   LOADING SCREEN
   ============================================ */
function initLoadingScreen() {
    const loadingScreen = document.querySelector('.loading-screen');
    
    setTimeout(() => {
        loadingScreen.classList.add('hidden');
    }, 2200);
}

/* ============================================
   CUSTOM CURSOR
   ============================================ */
function initCustomCursor() {
    const cursor = document.querySelector('.cursor');
    const cursorDot = document.querySelector('.cursor-dot');
    
    if (!cursor || !cursorDot) return;
    
    let mouseX = 0, mouseY = 0;
    let dotX = 0, dotY = 0;
    
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        
        cursor.style.left = mouseX + 'px';
        cursor.style.top = mouseY + 'px';
    });
    
    // Smooth cursor following
    function animateDot() {
        dotX += (mouseX - dotX) * 0.15;
        dotY += (mouseY - dotY) * 0.15;
        
        cursorDot.style.left = dotX + 'px';
        cursorDot.style.top = dotY + 'px';
        
        requestAnimationFrame(animateDot);
    }
    animateDot();
    
    // Hover effects
    const interactiveElements = document.querySelectorAll('a, button, .project-item, .cert-item, .contact-item, .skill-group');
    
    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursor.classList.add('hover');
            cursorDot.classList.add('hover');
        });
        
        el.addEventListener('mouseleave', () => {
            cursor.classList.remove('hover');
            cursorDot.classList.remove('hover');
        });
    });
}

/* ============================================
   CURSOR LIGHT EFFECT
   ============================================ */
function initCursorLight() {
    const cursorLight = document.querySelector('.cursor-light');
    
    if (!cursorLight) return;
    
    let mouseX = 0, mouseY = 0;
    
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        
        cursorLight.style.left = mouseX + 'px';
        cursorLight.style.top = mouseY + 'px';
    });
}

/* ============================================
   HERO CANVAS ANIMATION
   ============================================ */
function initHeroCanvas() {
    const canvas = document.getElementById('hero-canvas');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    
    let width, height;
    let particles = [];
    let mouseX = 0, mouseY = 0;
    
    function resize() {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    }
    
    class Particle {
        constructor() {
            this.reset();
        }
        
        reset() {
            this.x = Math.random() * width;
            this.y = Math.random() * height;
            this.vx = (Math.random() - 0.5) * 0.3;
            this.vy = (Math.random() - 0.5) * 0.3;
            this.size = Math.random() * 1.5 + 0.5;
            this.baseOpacity = Math.random() * 0.2 + 0.05;
            this.opacity = this.baseOpacity;
        }
        
        update() {
            this.x += this.vx;
            this.y += this.vy;
            
            // Mouse interaction
            const dx = this.x - mouseX;
            const dy = this.y - mouseY;
            const dist = Math.sqrt(dx * dx + dy * dy);
            
            if (dist < 150) {
                this.opacity = Math.min(this.baseOpacity + 0.15, 0.3);
            } else {
                this.opacity = this.baseOpacity;
            }
            
            if (this.x < 0 || this.x > width || this.y < 0 || this.y > height) {
                this.reset();
            }
        }
        
        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(196, 112, 75, ${this.opacity})`;
            ctx.fill();
        }
    }
    
    function initParticles() {
        particles = [];
        const count = Math.floor((width * height) / 15000);
        
        for (let i = 0; i < count; i++) {
            particles.push(new Particle());
        }
    }
    
    function drawLines() {
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                
                if (dist < 120) {
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.strokeStyle = `rgba(196, 112, 75, ${(1 - dist / 120) * 0.05})`;
                    ctx.lineWidth = 0.5;
                    ctx.stroke();
                }
            }
        }
    }
    
    function animate() {
        ctx.clearRect(0, 0, width, height);
        
        particles.forEach(p => {
            p.update();
            p.draw();
        });
        
        drawLines();
        
        requestAnimationFrame(animate);
    }
    
    // Track mouse position
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });
    
    resize();
    initParticles();
    animate();
    
    window.addEventListener('resize', () => {
        resize();
        initParticles();
    });
}

/* ============================================
   NAVIGATION
   ============================================ */
function initNavigation() {
    const navButtons = document.querySelectorAll('.nav-btn');
    const sections = document.querySelectorAll('section[id]');
    
    // Click navigation
    navButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const sectionId = btn.dataset.section;
            const targetSection = document.getElementById(sectionId);
            
            if (targetSection) {
                targetSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
    
    // Scroll spy
    const observerOptions = {
        root: null,
        rootMargin: '-50% 0px',
        threshold: 0
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const sectionId = entry.target.id;
                
                navButtons.forEach(btn => {
                    btn.classList.remove('active');
                    if (btn.dataset.section === sectionId) {
                        btn.classList.add('active');
                    }
                });
            }
        });
    }, observerOptions);
    
    sections.forEach(section => observer.observe(section));
}

/* ============================================
   TERMINAL
   ============================================ */
function initTerminal() {
    const terminalBtn = document.getElementById('terminalBtn');
    const terminal = document.getElementById('terminal');
    const terminalClose = document.getElementById('terminalClose');
    const terminalInput = document.getElementById('terminalInput');
    const terminalOutput = document.getElementById('terminalOutput');
    const terminalWelcome = document.getElementById('terminalWelcome');
    
    // Commands
    const commands = {
        'home': { action: () => scrollToSection('home'), response: 'Navigating to Home...' },
        'about': { action: () => scrollToSection('about'), response: 'Navigating to About...' },
        'skills': { action: () => scrollToSection('skills'), response: 'Navigating to Skills...' },
        'projects': { action: () => scrollToSection('projects'), response: 'Navigating to Projects...' },
        'certificates': { action: () => scrollToSection('certificates'), response: 'Navigating to Certificates...' },
        'certs': { action: () => scrollToSection('certificates'), response: 'Navigating to Certificates...' },
        'contact': { action: () => scrollToSection('contact'), response: 'Navigating to Contact...' },
        'help': { action: () => showHelp(), response: null },
        'clear': { action: () => clearTerminal(), response: null }
    };
    
    // Toggle terminal
    if (terminalBtn && terminal) {
        terminalBtn.addEventListener('click', () => {
            terminal.classList.toggle('active');
            if (terminal.classList.contains('active')) {
                terminalInput.focus();
                if (!localStorage.getItem('terminalVisited')) {
                    localStorage.setItem('terminalVisited', 'true');
                }
            }
        });
    }
    
    // Close terminal
    if (terminalClose && terminal) {
        terminalClose.addEventListener('click', () => {
            terminal.classList.remove('active');
        });
    }
    
    // Handle input
    if (terminalInput) {
        terminalInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                const cmd = terminalInput.value.trim().toLowerCase();
                
                if (cmd) {
                    executeCommand(cmd);
                }
                
                terminalInput.value = '';
            }
        });
    }
    
    function executeCommand(cmd) {
        addToOutput(cmd, 'cmd');
        
        if (commands[cmd]) {
            const command = commands[cmd];
            if (command.response) {
                addToOutput(command.response, 'response');
            }
            command.action();
        } else {
            addToOutput(`Command not found: ${cmd}. Type 'help' for available commands.`, 'error');
        }
        
        if (terminalOutput) {
            terminalOutput.scrollTop = terminalOutput.scrollHeight;
        }
    }
    
    function addToOutput(text, type) {
        if (!terminalOutput) return;
        
        const line = document.createElement('div');
        
        if (type === 'cmd') {
            line.innerHTML = `<span class="terminal-prompt">visitor@portfolio:~$</span> ${text}`;
        } else if (type === 'response') {
            line.innerHTML = `<span class="response">${text}</span>`;
        } else if (type === 'error') {
            line.innerHTML = `<span class="error">${text}</span>`;
        }
        
        terminalOutput.appendChild(line);
        
        if (terminalWelcome) {
            terminalWelcome.style.display = 'none';
        }
    }
    
    function scrollToSection(sectionId) {
        const section = document.getElementById(sectionId);
        if (section && terminal) {
            setTimeout(() => {
                terminal.classList.remove('active');
                section.scrollIntoView({ behavior: 'smooth' });
            }, 500);
        }
    }
    
    function showHelp() {
        const helpText = `
Available commands:
  home, about, skills, projects, certificates, contact  - Navigate to section
  help                                                      - Show this help message
  clear                                                     - Clear terminal output`;
        
        addToOutput(helpText.trim(), 'response');
    }
    
    function clearTerminal() {
        if (terminalOutput) {
            terminalOutput.innerHTML = '';
        }
        if (terminalWelcome) {
            terminalWelcome.style.display = 'block';
        }
    }
}

/* ============================================
   SOUND TOGGLE
   ============================================ */
function initSoundToggle() {
    const soundBtn = document.getElementById('soundBtn');
    const bgMusic = document.getElementById('bgMusic');
    
    if (!soundBtn || !bgMusic) return;
    
    let isMuted = localStorage.getItem('soundMuted') !== 'false';
    
    bgMusic.volume = 0;
    
    if (isMuted) {
        soundBtn.classList.add('muted');
    } else {
        soundBtn.classList.remove('muted');
    }
    
    soundBtn.addEventListener('click', () => {
        isMuted = !isMuted;
        localStorage.setItem('soundMuted', isMuted);
        
        if (isMuted) {
            fadeOut();
            soundBtn.classList.add('muted');
        } else {
            fadeIn();
            soundBtn.classList.remove('muted');
            bgMusic.play().catch(() => {});
        }
    });
    
    function fadeIn() {
        bgMusic.play().then(() => {
            let volume = 0;
            const fadeInterval = setInterval(() => {
                if (volume < 0.3) {
                    volume += 0.02;
                    bgMusic.volume = Math.min(volume, 0.3);
                } else {
                    clearInterval(fadeInterval);
                }
            }, 50);
        }).catch(() => {});
    }
    
    function fadeOut() {
        let volume = bgMusic.volume;
        const fadeInterval = setInterval(() => {
            if (volume > 0) {
                volume -= 0.02;
                bgMusic.volume = Math.max(volume, 0);
            } else {
                clearInterval(fadeInterval);
                bgMusic.pause();
            }
        }, 50);
    }
    
    document.addEventListener('click', () => {
        if (!isMuted && bgMusic.paused) {
            fadeIn();
        }
    }, { once: true });
}

/* ============================================
   SCROLL REVEAL
   ============================================ */
function initScrollReveal() {
    const revealElements = document.querySelectorAll('.about-grid, .skills-layout, .projects-list, .certs-grid, .contact-content');
    
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.classList.add('active');
                }, index * 100);
                
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    revealElements.forEach(el => {
        el.classList.add('reveal');
        observer.observe(el);
    });
}

/* ============================================
   KEYBOARD SHORTCUTS
   ============================================ */
function initKeyboardShortcuts() {
    document.addEventListener('keydown', (e) => {
        // Escape - close terminal
        if (e.key === 'Escape') {
            const terminal = document.getElementById('terminal');
            if (terminal && terminal.classList.contains('active')) {
                terminal.classList.remove('active');
            }
        }
        
        // Backtick - toggle terminal
        if (e.key === '`' && !e.target.matches('input, textarea')) {
            const terminal = document.getElementById('terminal');
            if (terminal) {
                terminal.classList.toggle('active');
                if (terminal.classList.contains('active')) {
                    document.getElementById('terminalInput').focus();
                }
            }
        }
    });
}
