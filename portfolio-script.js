// Mobile Menu Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        if (navMenu) {
            const isOpen = navMenu.classList.toggle('active');
            hamburger.setAttribute('aria-expanded', String(isOpen));
        }
    });
}

// Close mobile menu when link is clicked
const navLinks = document.querySelectorAll('.nav-link');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        if (navMenu) {
            navMenu.classList.remove('active');
        }
        if (hamburger) {
            hamburger.setAttribute('aria-expanded', 'false');
        }
    });
});

// Close mobile menu on outside click or Escape key
document.addEventListener('click', (e) => {
    if (navMenu && navMenu.classList.contains('active') && !e.target.closest('.navbar')) {
        navMenu.classList.remove('active');
        if (hamburger) hamburger.setAttribute('aria-expanded', 'false');
    }
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navMenu && navMenu.classList.contains('active')) {
        navMenu.classList.remove('active');
        if (hamburger) {
            hamburger.setAttribute('aria-expanded', 'false');
            hamburger.focus();
        }
    }
});

// Active nav link highlight on scroll
window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('section');

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
});

function setView(viewClass, targetId = null) {
    const views = [
        'view-home',
        'view-learn-more',
        'view-contact-only',
        'view-about-only',
        'view-skills-only',
        'view-experience-only',
        'view-education-only',
        'view-projects-only'
    ];

    document.body.classList.remove(...views);
    if (viewClass) {
        document.body.classList.add(viewClass);
    }

    if (targetId) {
        const target = document.getElementById(targetId);
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

// Smooth scroll and section switching for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href').slice(1);

        if (targetId === 'about') {
            setView('view-about-only', 'about');
            return;
        }
        if (targetId === 'skills') {
            setView('view-skills-only', 'skills');
            return;
        }
        if (targetId === 'experience') {
            setView('view-experience-only', 'experience');
            return;
        }
        if (targetId === 'education') {
            setView('view-education-only', 'education');
            return;
        }
        if (targetId === 'projects') {
            setView('view-projects-only', 'projects');
            return;
        }
        if (targetId === 'contact') {
            setView('view-contact-only', 'contact');
            return;
        }
        if (targetId === 'home') {
            setView('view-home');
            return;
        }
    });
});

// Hero buttons control the entry view
const heroLearnMore = document.querySelector('.hero .btn-secondary');
const heroGetInTouch = document.querySelector('.hero .btn-primary');

if (heroLearnMore) {
    heroLearnMore.addEventListener('click', (e) => {
        e.preventDefault();
        setView('view-learn-more', 'about');
    });
}

if (heroGetInTouch) {
    heroGetInTouch.addEventListener('click', (e) => {
        e.preventDefault();
        setView('view-contact-only', 'contact');
    });
}

// Contact Form Handler
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form values
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const subject = document.getElementById('subject').value;
        const message = document.getElementById('message').value;

        // Create mailto link
        const mailtoLink = `mailto:latsuortiz@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`)}`;
        
        // Open email client
        window.location.href = mailtoLink;

        // Show success message
        showSuccessMessage();

        // Reset form
        contactForm.reset();
    });
}

// Success Message
function showSuccessMessage() {
    const message = document.createElement('div');
    message.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: linear-gradient(135deg, #0066cc, #00a8ff);
        color: white;
        padding: 1rem 2rem;
        border-radius: 50px;
        box-shadow: 0 5px 20px rgba(0, 102, 204, 0.3);
        z-index: 9999;
        animation: slideInRight 0.5s ease;
        font-weight: 600;
    `;
    message.textContent = '✓ Thank you! I\'ll get back to you soon.';
    document.body.appendChild(message);

    setTimeout(() => {
        message.style.animation = 'slideOutRight 0.5s ease';
        setTimeout(() => {
            message.remove();
        }, 500);
    }, 3000);
}

// Animation Styles
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }

    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }

    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(20px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(style);

// Intersection Observer for scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 0.6s ease forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe skill bars and cards
document.querySelectorAll('.skill-category, .experience-card, .highlight-card, .edu-content').forEach(el => {
    observer.observe(el);
});

// Dynamic year in footer
const year = new Date().getFullYear();
const footerYear = document.querySelector('.footer');
if (footerYear && !footerYear.textContent.includes(year)) {
    // Already has dynamic year or we can update it
}

// Phone and Email linking
const phoneLink = document.querySelector('a[href^="tel:"]');
const emailLink = document.querySelector('a[href^="mailto:"]');

if (phoneLink && !navigator.userAgent.match(/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i)) {
    // On desktop, show copy-to-clipboard option on hover
    phoneLink.addEventListener('click', function(e) {
        if (!navigator.userAgent.match(/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i)) {
            e.preventDefault();
            const phone = '+233206778550';
            navigator.clipboard.writeText(phone).then(() => {
                showNotification('Phone number copied to clipboard!');
            });
        }
    });
}

// Notification function
function showNotification(text) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #10b981;
        color: white;
        padding: 1rem 2rem;
        border-radius: 50px;
        box-shadow: 0 5px 20px rgba(0, 0, 0, 0.2);
        z-index: 9999;
        font-weight: 600;
        animation: slideInRight 0.5s ease;
    `;
    notification.textContent = text;
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.5s ease';
        setTimeout(() => {
            notification.remove();
        }, 500);
    }, 2000);
}

// Skill bars animation on scroll
const skillBars = document.querySelectorAll('.skill-progress');
let skillsAnimated = false;

const skillsSection = document.querySelector('.skills');
if (skillsSection) {
    const skillsObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting && !skillsAnimated) {
                skillBars.forEach(bar => {
                    const width = bar.style.width;
                    bar.style.width = '0';
                    setTimeout(() => {
                        bar.style.transition = 'width 1.5s ease';
                        bar.style.width = width;
                    }, 100);
                });
                skillsAnimated = true;
                skillsObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });

    skillsObserver.observe(skillsSection);
}

// Parallax effect for hero section (subtle)
window.addEventListener('scroll', () => {
    const hero = document.querySelector('.hero');
    if (hero) {
        const scrolled = window.pageYOffset;
        hero.style.backgroundPosition = `center ${scrolled * 0.5}px`;
    }
});

// Add scroll to top button
function createScrollToTopButton() {
    const button = document.createElement('button');
    button.type = 'button';
    button.setAttribute('aria-label', 'Scroll to top');
    button.textContent = '↑';
    button.style.cssText = `
        position: fixed;
        bottom: 5rem;
        right: 1rem;
        width: 50px;
        height: 50px;
        background: linear-gradient(135deg, #0066cc, #00a8ff);
        color: white;
        border: none;
        border-radius: 50%;
        cursor: pointer;
        font-size: 1.5rem;
        display: none;
        z-index: 999;
        box-shadow: 0 5px 20px rgba(0, 102, 204, 0.3);
        transition: all 0.3s ease;
    `;

    document.body.appendChild(button);

    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            button.style.display = 'block';
        } else {
            button.style.display = 'none';
        }
    });

    button.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    button.addEventListener('mouseover', () => {
        button.style.transform = 'translateY(-5px)';
    });

    button.addEventListener('mouseout', () => {
        button.style.transform = 'translateY(0)';
    });
}

createScrollToTopButton();

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    console.log('Welcome to Ortiz Atsu Lodonu Portfolio!');
    
    // Add animation delay to cards
    const cards = document.querySelectorAll('.skill-category, .experience-card, .highlight-card');
    cards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.1}s`;
    });
});

// Prevent default for mobile phone linking if needed
if (navigator.userAgent.match(/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i)) {
    // Phone linking works normally on mobile
} else {
    // Copy on desktop click (already handled above)
}

// ========== TRANQUILITY CHATBOT ==========
class TranquilityChatbot {
    constructor() {
        this.knowledgeBase = {
            name: 'Ortiz',
            greetings: ['hello', 'hi', 'hey', 'greetings', 'how are you', 'what\'s up'],
            education: {
                current: 'Accra Technical University - B.Tech in Applied Informatics (Level 300)',
                previous: 'Keta Senior High School - General Science',
                trigger: ['education', 'school', 'university', 'degree', 'study', 'studies']
            },
            skills: {
                programming: ['C Programming', 'HTML', 'CSS', 'JavaScript', 'C++', 'SQL'],
                design: ['Graphic Design', 'UI/UX Design', 'Branding'],
                specializations: ['Artificial Intelligence', 'Problem Solving', 'Microsoft Office'],
                trigger: ['skills', 'expertise', 'proficiency', 'ability', 'programming', 'design']
            },
            experience: {
                agentcon: 'AgentCon Volunteer (2025) - Event Coordinator & Attendee Support',
                telecel: 'Customer Service Representative (2025) - Telecel Ghana',
                istsa: 'Public Relations Officer (Previous) - Information Systems & Technology Student\'s Association',
                vicePresident: 'Vice President (Current) - Information Systems & Technology Students Association: won the 2026 election after launching a campaign for the position, built relationships with other student associations, oversaw committee activities, and organized student-benefit programs',
                tutor: 'Programming Tutor (Ongoing) - C Programming Language',
                trigger: ['experience', 'work', 'job', 'position', 'role', 'volunteered', 'volunteer']
            },
            about: {
                profession: 'Web Developer, Software Engineer, Graphic Designer, and AI-Powered Applications Developer',
                passion: 'Technology innovation and creating impactful solutions',
                role: 'Vice President of the Information Systems & Technology Students Association; won the 2026 election after launching a campaign for the position',
                tutor: 'C Programming Tutor',
                trigger: ['about', 'who', 'yourself', 'what do you do', 'profession', 'career']
            },
            projects: {
                compssaPortal: 'COMPSSA Portal - a role-based portal for the Computer Science Students\' Association to manage student registration, payment status, souvenir distribution, QR check-in, receipts, exports, and audit logs. Built with Next.js 15, React 19, TypeScript, Tailwind CSS, Firebase, Firestore, and Vercel.',
                istConnect: 'IST Connect - a student platform for academic performance tracking, AI tutoring, quizzes, notes, student forums, direct messaging, and personalized study timetables. Built with React, TypeScript, Vite, Tailwind CSS, Firebase, Gemini API, Recharts, and PWA technologies.',
                houseOfAura: 'House of Aura - a ready-to-wear fashion brand website for women who love feminine, playful, and flattering pieces. Features include shopping, FAQs, ordering, and contact. Built with HTML, CSS, and JavaScript.',
                trigger: ['project', 'projects', 'portfolio', 'compssa', 'ist connect', 'house of aura', 'houseof aura', 'app', 'website']
            }
        };

        this.chatbox = document.getElementById('chatbot-messages');
        this.input = document.getElementById('chatbot-input');
        this.sendBtn = document.getElementById('chatbot-send');
        this.toggleBtn = document.getElementById('chatbot-toggle');
        this.closeBtn = document.querySelector('.chatbot-close');
        this.container = document.querySelector('.chatbot-container');
        this.hasOpenedBefore = false;

        this.initializeEventListeners();
    }

    initializeEventListeners() {
        if (this.sendBtn) {
            this.sendBtn.addEventListener('click', () => this.handleUserMessage());
        }
        if (this.input) {
            this.input.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') this.handleUserMessage();
            });
        }
        
        // Toggle chatbot on header button click
        const chatbotHeader = document.querySelector('.chatbot-toggle-btn');
        if (chatbotHeader) {
            chatbotHeader.addEventListener('click', () => this.toggleChatbot());
        }
        this.headerToggleBtn = chatbotHeader;
        
        if (this.toggleBtn) {
            this.toggleBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                this.toggleChatbot();
            });
        }

        if (this.closeBtn) {
            this.closeBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                this.closeChatbot();
            });
        }
    }

    toggleChatbot() {
        const isMinimized = this.container.classList.toggle('minimized');
        if (this.headerToggleBtn) {
            this.headerToggleBtn.setAttribute('aria-expanded', String(!isMinimized));
        }
        
        if (!isMinimized) {
            // Expanded - show welcome message if first time opened
            if (!this.hasOpenedBefore) {
                this.addWelcomeMessage();
                this.hasOpenedBefore = true;
            }
            // Focus input when opened
            if (this.input) {
                setTimeout(() => this.input.focus(), 300);
            }
        }
    }

    closeChatbot() {
        if (this.container) {
            this.container.classList.add('minimized');
        }
        if (this.headerToggleBtn) {
            this.headerToggleBtn.setAttribute('aria-expanded', 'false');
        }
    }

    addWelcomeMessage() {
        setTimeout(() => {
            this.displayMessage('Welcome! I\'m Tranquility, an AI assistant here to answer questions about Ortiz. Ask me about his education, experience, skills, projects, leadership, contact details, or CV.', 'bot');
        }, 500);
    }

    handleUserMessage() {
        const userMessage = this.input.value.trim();
        if (!userMessage) return;

        this.displayMessage(userMessage, 'user');
        this.input.value = '';

        // Show typing indicator
        this.showTypingIndicator();

        // Simulate typing with a longer delay for natural feel
        setTimeout(() => {
            this.removeTypingIndicator();
            const botResponse = this.generateResponse(userMessage);
            this.displayMessage(botResponse, 'bot');
        }, 800);
    }

    showTypingIndicator() {
        const typingDiv = document.createElement('div');
        typingDiv.className = 'chatbot-message bot-message typing-indicator';
        typingDiv.id = 'typing-indicator';
        
        const contentDiv = document.createElement('div');
        contentDiv.className = 'message-content';
        contentDiv.innerHTML = '<span class="dot"></span><span class="dot"></span><span class="dot"></span>';
        
        typingDiv.appendChild(contentDiv);
        this.chatbox.appendChild(typingDiv);
        this.chatbox.scrollTop = this.chatbox.scrollHeight;
    }

    removeTypingIndicator() {
        const typingIndicator = document.getElementById('typing-indicator');
        if (typingIndicator) {
            typingIndicator.remove();
        }
    }

    generateResponse(userMessage) {
        const message = userMessage.toLowerCase();

        // CV generation
        if (/(create|generate|make|build|download|show).*(cv|resume)|\b(cv|resume)\b/.test(message)) {
            this.displayCvAction();
            return 'I can create a professional CV from the information on this website. Use the button below to open a print-ready version, then choose “Save as PDF” or print it.';
        }

        // Greeting responses
        if (this.knowledgeBase.greetings.some(greeting => message.includes(greeting))) {
            return 'Hello! I\'m Tranquility. I\'m here to answer questions about Ortiz. What would you like to know?';
        }

        // Education
        if (this.knowledgeBase.education.trigger.some(word => message.includes(word))) {
            return `📚 Education:\n\n${this.knowledgeBase.education.current}\n\nPrevious education: ${this.knowledgeBase.education.previous}`;
        }

        // Skills
        if (this.knowledgeBase.skills.trigger.some(word => message.includes(word))) {
            return `💻 Skills & Expertise:\n\nProgramming: ${this.knowledgeBase.skills.programming.join(', ')}\n\nDesign: ${this.knowledgeBase.skills.design.join(', ')}\n\nSpecializations: ${this.knowledgeBase.skills.specializations.join(', ')}`;
        }

        // Projects
        if (this.knowledgeBase.projects.trigger.some(word => message.includes(word))) {
            if (message.includes('compssa')) {
                return `COMPSSA Portal:\n\n${this.knowledgeBase.projects.compssaPortal}`;
            }
            if (message.includes('ist connect') || (message.includes('student') && message.includes('app'))) {
                return `IST Connect:\n\n${this.knowledgeBase.projects.istConnect}`;
            }
            if (message.includes('house') || message.includes('aura') || message.includes('fashion')) {
                return `House of Aura:\n\n${this.knowledgeBase.projects.houseOfAura}`;
            }
            return `Projects:\n\n${this.knowledgeBase.projects.compssaPortal}\n\n${this.knowledgeBase.projects.istConnect}\n\n${this.knowledgeBase.projects.houseOfAura}`;
        }

        // Experience
        if (this.knowledgeBase.experience.trigger.some(word => message.includes(word))) {
            return `💼 Experience & Involvement:\n\n${this.knowledgeBase.experience.vicePresident}\n\n${this.knowledgeBase.experience.istsa}\n\n${this.knowledgeBase.experience.agentcon}\n\n${this.knowledgeBase.experience.telecel}\n\n${this.knowledgeBase.experience.tutor}`;
        }

        // About/Who
        if (this.knowledgeBase.about.trigger.some(word => message.includes(word))) {
            return `👤 About Lodonu:\n\nProfession: ${this.knowledgeBase.about.profession}\n\nCurrent Role: ${this.knowledgeBase.about.role}\n\nPassion: ${this.knowledgeBase.about.passion}\n\nAlso serves as a ${this.knowledgeBase.about.tutor}`;
        }

        // Contact info
        if (message.includes('contact') || message.includes('email') || message.includes('phone') || message.includes('whatsapp') || message.includes('message')) {
            return '📧 Contact Information:\n\nEmail: latsuortiz@gmail.com\nPhone: +233 206 778 550\nWhatsApp: https://wa.me/233538954111\nLocation: Accra, Ghana\n\nYou can also find Ortiz on LinkedIn and Instagram!';
        }

        // Name
        if (message.includes('name') || message.includes('you are') || message.includes('who are you')) {
            return `I'm Tranquility, an AI assistant. I'm here to help answer questions about Ortiz - his education, career, experience, and skills.`;
        }

        // Default response for out-of-scope questions
        return `I'm only permitted to answer questions about Ortiz, his education, career, experience, and skills. Please feel free to ask me about those topics! 😊`;
    }

    displayMessage(message, sender) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `chatbot-message ${sender}-message`;

        const contentDiv = document.createElement('div');
        contentDiv.className = 'message-content';
        contentDiv.textContent = message;

        messageDiv.appendChild(contentDiv);
        this.chatbox.appendChild(messageDiv);

        // Scroll to bottom
        this.chatbox.scrollTop = this.chatbox.scrollHeight;
    }

    displayCvAction() {
        const actionDiv = document.createElement('div');
        actionDiv.className = 'chatbot-message bot-message cv-action-message';
        const contentDiv = document.createElement('div');
        contentDiv.className = 'message-content';
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'cv-download-btn';
        button.innerHTML = '<i class="fas fa-file-arrow-down"></i> Open professional CV';
        button.addEventListener('click', () => this.openCvWindow());
        contentDiv.appendChild(button);
        actionDiv.appendChild(contentDiv);
        this.chatbox.appendChild(actionDiv);
        this.chatbox.scrollTop = this.chatbox.scrollHeight;
    }

    openCvWindow() {
        const cvWindow = window.open('', '_blank');
        if (!cvWindow) return;
        cvWindow.document.write(`<!doctype html><html><head><meta charset="utf-8"><title>Ortiz Atsu Lodonu - CV</title><style>
            body{font-family:Arial,sans-serif;color:#1f2937;max-width:850px;margin:32px auto;padding:0 32px;line-height:1.5}h1{margin:0 0 4px;color:#111827;font-size:30px}h2{font-size:15px;text-transform:uppercase;letter-spacing:1px;border-bottom:2px solid #2563eb;padding-bottom:5px;margin:22px 0 10px;color:#2563eb}h3{margin:10px 0 2px;font-size:15px}.muted{color:#4b5563}.contact{font-size:12px;margin-bottom:20px}.item{margin-bottom:12px}ul{margin:4px 0;padding-left:20px}li{margin-bottom:3px}.skills{line-height:1.8}@media print{body{margin:0 auto;padding:0 12px}}
        </style></head><body><h1>Ortiz Atsu Lodonu</h1><div class="muted">Web Developer | Software Engineer | Graphic Designer | AI-Powered Applications Developer | C Programming Tutor</div><div class="contact">Accra, Ghana &nbsp; | &nbsp; latsuortiz@gmail.com &nbsp; | &nbsp; +233 206 778 550 &nbsp; | &nbsp; WhatsApp: wa.me/233538954111</div>
        <h2>Professional Profile</h2><p>Level 300 Applied Informatics student and software-focused web developer who builds responsive digital products with React, TypeScript, JavaScript, Firebase, and SQL. Combines software development, UI/UX design, technical communication, leadership, and C programming instruction to deliver practical solutions and support user-focused outcomes.</p>
        <h2>Education</h2><div class="item"><h3>Accra Technical University</h3><div class="muted">B.Tech in Applied Informatics - Level 300 (In Progress)</div><div>Focus: software development, database management, systems design, and emerging technologies.</div></div><div class="item"><h3>Keta Senior High School</h3><div class="muted">General Science</div></div>
        <h2>Experience & Leadership</h2><div class="item"><h3>Vice President</h3><div class="muted">Information Systems & Technology Students Association - Current</div><ul><li>Built partnerships with other student associations to strengthen cross-organization collaboration.</li><li>Coordinated committee activities, delegated responsibilities, and supported timely execution.</li><li>Organized student-benefit programs using stakeholder communication and project coordination.</li></ul></div><div class="item"><h3>Public Relations Officer</h3><div class="muted">Information Systems & Technology Students Association - Previous</div><ul><li>Led communications and community engagement initiatives for a student technology association.</li><li>Managed social media content and digital marketing to improve organizational visibility.</li></ul></div><div class="item"><h3>Programming Tutor</h3><div class="muted">C Programming Language - Ongoing</div><ul><li>Teach programming fundamentals, problem solving, debugging, and core C programming concepts.</li><li>Develop practical exercises and provide one-to-one mentoring to support learner progress.</li></ul></div><div class="item"><h3>Event Coordinator & Attendee Support</h3><div class="muted">AgentCon Volunteer - 2025</div><div>Supported event coordination, attendee communication, and on-site operations.</div></div><div class="item"><h3>Customer Service Representative</h3><div class="muted">Telecel Ghana - 2025</div><div>Resolved customer inquiries through clear communication, service knowledge, and structured problem solving.</div></div>
        <h2>Projects</h2><div class="item"><h3>COMPSSA Portal</h3><div>Built a role-based portal for the Computer Science Students' Association to manage student registration, payment status, souvenir distribution, QR check-in, receipts, CSV/Excel exports, and audit logs using Next.js 15, React 19, TypeScript, Tailwind CSS, Firebase, Firestore, and Vercel.</div></div><div class="item"><h3>IST Connect</h3><div>Built a student platform for academic performance tracking, AI tutoring, quizzes, notes, forums, direct messaging, and personalized study timetables using React, TypeScript, Vite, Tailwind CSS, Firebase, Gemini API, Recharts, and PWA technologies.</div></div><div class="item"><h3>House of Aura</h3><div>Designed and developed a responsive ready-to-wear fashion brand website with HTML, CSS, and JavaScript, including shopping, FAQs, ordering, and contact features.</div></div>
        <h2>Skills</h2><p class="skills">C, C++, HTML, CSS, JavaScript, SQL, React, TypeScript, Firebase, Tailwind CSS, Graphic Design, UI/UX Design, Branding, Artificial Intelligence, Problem Solving, Microsoft Office</p>
        <h2>Professional Links</h2><p>LinkedIn: linkedin.com/in/lodonu-atsu-ortiz-009194355<br>Instagram: instagram.com/ortiz.oal<br>X: x.com/Ortiz_oal<br>WhatsApp: wa.me/233538954111</p></body></html>`);
        cvWindow.document.close();
        cvWindow.focus();
        setTimeout(() => cvWindow.print(), 250);
    }
}

// Initialize chatbot when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    new TranquilityChatbot();
});














