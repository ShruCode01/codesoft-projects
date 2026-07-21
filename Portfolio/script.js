/**
 * Portfolio Interactive Scripts
 * 
 * Features:
 * 1. Navbar style change on scroll
 * 2. Active link highlighting (ScrollSpy manual implementation)
 * 3. Smooth scrolling
 * 4. Contact Form Handling
 */

document.addEventListener('DOMContentLoaded', () => {

    // --- 0. Theme Toggle Logic ---
    const themeToggle = document.getElementById('themeToggle');
    const icon = themeToggle.querySelector('i');
    
    // Check local storage or system preference
    const currentTheme = localStorage.getItem('theme');
    if (currentTheme) {
        document.documentElement.setAttribute('data-theme', currentTheme);
        if (currentTheme === 'light') {
            icon.classList.remove('fa-sun');
            icon.classList.add('fa-moon');
            icon.classList.remove('text-white');
            icon.classList.add('text-primary');
            themeToggle.classList.remove('text-white');
            themeToggle.classList.add('text-primary');
        }
    }

    themeToggle.addEventListener('click', () => {
        let theme = document.documentElement.getAttribute('data-theme');
        if (theme === 'light') {
            document.documentElement.setAttribute('data-theme', 'dark');
            localStorage.setItem('theme', 'dark');
            icon.classList.remove('fa-moon', 'text-primary');
            icon.classList.add('fa-sun', 'text-white');
            themeToggle.classList.remove('text-primary');
            themeToggle.classList.add('text-white');
        } else {
            document.documentElement.setAttribute('data-theme', 'light');
            localStorage.setItem('theme', 'light');
            icon.classList.remove('fa-sun', 'text-white');
            icon.classList.add('fa-moon', 'text-primary');
            themeToggle.classList.remove('text-white');
            themeToggle.classList.add('text-primary');
        }
    });
    
    // --- 1. Navbar Scroll Effect ---
    const navbar = document.getElementById('mainNav');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('shadow-sm', 'scrolled');
        } else {
            navbar.classList.remove('shadow-sm', 'scrolled');
        }
    });

    // --- 2. Active Link Highlighting (ScrollSpy) ---
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');

    // Function to update active link
    const updateActiveLink = () => {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            // Offset logic: Check if scroll is within section bounds
            // - 100 provides a buffer for the fixed header
            if (pageYOffset >= (sectionTop - 100)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(current)) {
                link.classList.add('active');
            }
        });
    };

    window.addEventListener('scroll', updateActiveLink);

    // --- 3. Smooth Close Mobile Menu on Click ---
    // Closes the navbar collapse when a link is clicked on mobile
    const navbarCollapse = document.querySelector('.navbar-collapse');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (window.getComputedStyle(document.querySelector('.navbar-toggler')).display !== 'none') {
                const bsCollapse = new bootstrap.Collapse(navbarCollapse, {toggle: false});
                bsCollapse.hide();
            }
        });
    });

    // --- 4. Contact Form Handling (Dummy) ---
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Get values
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const message = document.getElementById('message').value;

            // Simple validation simulation
            if (name && email && message) {
                // In a real app, this would be an API call
                alert(`Thank you, ${name}! Your message has been sent successfully. (This is a demo action)`);
                contactForm.reset();
            } else {
                alert('Please fill in all fields.');
            }
        });
    }
});