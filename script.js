document.addEventListener('DOMContentLoaded', () => {

    // --- 1. Navigation Header Scroll Effect ---
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // --- 2. Hamburger Mobile Menu ---
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');
    
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        const icon = hamburger.querySelector('i');
        if (navMenu.classList.contains('active')) {
            icon.setAttribute('data-lucide', 'x');
        } else {
            icon.setAttribute('data-lucide', 'menu');
        }
        lucide.createIcons(); // Redraw icons
    });

    // Close menu when clicking links
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            const icon = hamburger.querySelector('i');
            icon.setAttribute('data-lucide', 'menu');
            lucide.createIcons();
        });
    });

    // --- 3. Interactive Project Filtering ---
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Update active state of button
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            const filterValue = button.getAttribute('data-filter');

            projectCards.forEach(card => {
                const category = card.getAttribute('data-category');
                
                // Reset card classes
                card.style.opacity = '0';
                card.style.transform = 'scale(0.95)';
                
                setTimeout(() => {
                    if (filterValue === 'all' || category === filterValue) {
                        card.classList.remove('hide');
                        setTimeout(() => {
                            card.style.opacity = '1';
                            card.style.transform = 'scale(1)';
                        }, 50);
                    } else {
                        card.classList.add('hide');
                    }
                }, 300);
            });
        });
    });

    // --- 4. Scroll Reveal Animations (Intersection Observer) ---
    const revealElements = document.querySelectorAll('.reveal-on-scroll');
    
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                observer.unobserve(entry.target); // Animates once
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });

    // Also reveal timeline content items and blog cards automatically
    document.querySelectorAll('.timeline-item, .blog-card').forEach(element => {
        element.classList.add('reveal-on-scroll');
        revealObserver.observe(element);
    });

    // --- 5. Contact Form Validation & Submission ---
    const form = document.getElementById('contact-form');
    const successScreen = document.getElementById('form-success');

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        let isValid = true;
        
        // Name field validation
        const nameInput = document.getElementById('name');
        const nameGroup = nameInput.parentElement;
        if (nameInput.value.trim() === '') {
            nameGroup.classList.add('invalid');
            isValid = false;
        } else {
            nameGroup.classList.remove('invalid');
        }

        // Email field validation
        const emailInput = document.getElementById('email');
        const emailGroup = emailInput.parentElement;
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(emailInput.value.trim())) {
            emailGroup.classList.add('invalid');
            isValid = false;
        } else {
            emailGroup.classList.remove('invalid');
        }

        // Message field validation
        const messageInput = document.getElementById('message');
        const messageGroup = messageInput.parentElement;
        if (messageInput.value.trim() === '') {
            messageGroup.classList.add('invalid');
            isValid = false;
        } else {
            messageGroup.classList.remove('invalid');
        }

        // If form is valid, trigger success state
        if (isValid) {
            // Mock submission - reveal success message
            successScreen.classList.add('active');
            
            // Optionally, reset form after animation
            setTimeout(() => {
                form.reset();
            }, 600);
        }
    });

    // Clear error class on input
    const inputs = form.querySelectorAll('input, textarea');
    inputs.forEach(input => {
        input.addEventListener('input', () => {
            if (input.value.trim() !== '') {
                input.parentElement.classList.remove('invalid');
            }
        });
    });

});
