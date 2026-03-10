// Navbar scroll effect
window.addEventListener('scroll', () => {
    const nav = document.getElementById('navbar');
    if (window.scrollY > 50) {
        nav.classList.add('scrolled');
    } else {
        nav.classList.remove('scrolled');
    }
});

// Mobile menu toggle
const mobileBtn = document.querySelector('.mobile-menu-btn');
const navLinks = document.querySelector('.nav-links');

mobileBtn.addEventListener('click', () => {
    navLinks.classList.toggle('active');

    // Toggle icon
    const icon = mobileBtn.querySelector('i');
    if (navLinks.classList.contains('active')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-times');
    } else {
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
    }
});

// Close mobile menu when clicking a link
const links = document.querySelectorAll('.nav-links a');
links.forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        const icon = mobileBtn.querySelector('i');
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
    });
});

// Active link highlighting during scroll
const sections = document.querySelectorAll('section');
const navItems = document.querySelectorAll('.nav-links li a:not(.btn-primary-small)');

window.addEventListener('scroll', () => {
    let current = '';

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= (sectionTop - 200)) {
            current = section.getAttribute('id');
        }
    });

    navItems.forEach(item => {
        item.classList.remove('active');
        if (item.getAttribute('href').includes(current)) {
            item.classList.add('active');
        }
    });
});

// Form submission (prevent default layout jump)
const enrollForm = document.querySelector('.enroll-form');
if (enrollForm) {
    enrollForm.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Thank you for your application! Sonali Dias will contact you shortly to confirm the registration.');
        enrollForm.reset();
    });
}

// Update UI if student is logged in
document.addEventListener('DOMContentLoaded', () => {
    const loggedInStudent = JSON.parse(sessionStorage.getItem('loggedInStudent'));

    if (loggedInStudent) {
        // Change top bar login button
        const topLoginBtn = document.getElementById('top-login-btn');
        if (topLoginBtn) {
            topLoginBtn.innerHTML = `<i class="fas fa-user-circle"></i> ${loggedInStudent.name.split(' ')[0]}'s Profile`;
            topLoginBtn.href = 'dashboard.html';
        }

        // Change nav login button
        const navLoginBtn = document.getElementById('nav-login-btn');
        if (navLoginBtn) {
            navLoginBtn.innerHTML = `<i class="fas fa-user-circle"></i> Dashboard`;
            navLoginBtn.href = 'dashboard.html';
            navLoginBtn.style.color = 'var(--primary)';
        }
    }

    // Password visibility toggle
    const togglePassword = document.getElementById('toggle-password');
    const passwordInput = document.getElementById('password');

    if (togglePassword && passwordInput) {
        togglePassword.addEventListener('click', function () {
            // Toggle the type attribute
            const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
            passwordInput.setAttribute('type', type);

            // Toggle the icon
            this.classList.toggle('fa-eye');
            this.classList.toggle('fa-eye-slash');
        });
    }
});
