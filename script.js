document.addEventListener('DOMContentLoaded', () => {

    // ===============================
    // MOBILE NAVIGATION
    // ===============================
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            hamburger.classList.toggle('toggle');
        });
    }

    // ===============================
    // FADE-IN ANIMATION
    // ===============================
    const faders = document.querySelectorAll('.fade-in');

    const appearOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const appearOnScroll = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        });
    }, appearOptions);

    faders.forEach(fader => appearOnScroll.observe(fader));

    // ===============================
    // THEME LOAD
    // ===============================
    const savedTheme = localStorage.getItem('selectedTheme') || 'minimal-light';
    changeTheme(savedTheme);

    const themeDropdown = document.getElementById('themeSelect');
    if (themeDropdown) {
        themeDropdown.value = savedTheme;
    }

    // ===============================
    // BOOKING FORM (FIXED)
    // ===============================
    const bookingForm = document.getElementById('bookingForm');

    if (bookingForm) {

        const dateInput = document.getElementById('date');
        if (dateInput) {
            const today = new Date().toISOString().split('T')[0];
            dateInput.setAttribute('min', today);
        }

        const inputs = bookingForm.querySelectorAll('input, select');

        // Remove red border while typing
        inputs.forEach(input => {
            input.addEventListener('input', () => {
                if (input.value.trim()) {
                    input.classList.remove('invalid-input');
                }
            });
        });

        bookingForm.addEventListener('submit', function(e) {
            e.preventDefault();

            let isValid = true;

            const name = document.getElementById('fullName');
            const email = document.getElementById('email');
            const date = document.getElementById('date');
            const timeSlot = document.getElementById('timeSlot');
            const yogaType = document.getElementById('yogaType');

            // Hide previous errors
            document.querySelectorAll('.error-msg').forEach(el => {
                el.style.display = 'none';
            });

            // Remove old red borders
            inputs.forEach(input => input.classList.remove('invalid-input'));

            // Validation
            if (!name.value.trim()) {
                name.classList.add('invalid-input');
                document.getElementById('nameError').style.display = 'block';
                isValid = false;
            }

            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!email.value.trim() || !emailRegex.test(email.value)) {
                email.classList.add('invalid-input');
                document.getElementById('emailError').style.display = 'block';
                isValid = false;
            }

            if (!date.value) {
                date.classList.add('invalid-input');
                document.getElementById('dateError').style.display = 'block';
                isValid = false;
            }

            if (!timeSlot.value) {
                timeSlot.classList.add('invalid-input');
                document.getElementById('timeError').style.display = 'block';
                isValid = false;
            }

            if (!yogaType.value) {
                yogaType.classList.add('invalid-input');
                document.getElementById('typeError').style.display = 'block';
                isValid = false;
            }

            // ===============================
            // SUCCESS FLOW
            // ===============================
            if (isValid) {

                const bookingData = {
                    id: Date.now(),
                    name: name.value,
                    email: email.value,
                    date: date.value,
                    timeSlot: timeSlot.value,
                    yogaType: yogaType.value,
                    status: 'Confirmed'
                };

                let bookings = JSON.parse(localStorage.getItem('pragya_bookings')) || [];
                bookings.push(bookingData);
                localStorage.setItem('pragya_bookings', JSON.stringify(bookings));

                const successBox = document.getElementById('bookingSuccess');
                successBox.style.display = 'block';

                // Reset form
                bookingForm.reset();

                // ✅ FIX: remove red + errors after reset
                document.querySelectorAll('.error-msg').forEach(el => {
                    el.style.display = 'none';
                });

                inputs.forEach(input => {
                    input.classList.remove('invalid-input');
                });

                // Hide after 5 sec
                setTimeout(() => {
                    successBox.style.display = 'none';
                }, 5000);
            }
        });
    }

    // ===============================
    // CONTACT FORM
    // ===============================
    const contactForm = document.getElementById('contactForm');

    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();

            const name = document.getElementById('contactName').value.trim();
            const email = document.getElementById('contactEmail').value.trim();
            const message = document.getElementById('contactMessage').value.trim();

            if (name && email && message) {
                document.getElementById('contactSuccess').style.display = 'block';
                contactForm.reset();

                setTimeout(() => {
                    document.getElementById('contactSuccess').style.display = 'none';
                }, 5000);
            }
        });
    }

});

// ===============================
// THEME FUNCTION
// ===============================
function changeTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('selectedTheme', theme);
}