document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Mobile Navigation Toggle
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            hamburger.classList.toggle('toggle');
        });
    }
    // 2. Intersection Observer for Fade-in Animations
    const faders = document.querySelectorAll('.fade-in');
    
    const appearOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };
    const appearOnScroll = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                return;
            } else {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, appearOptions);
    faders.forEach(fader => {
        appearOnScroll.observe(fader);
    });
    // Handle initial visible elements
    setTimeout(() => {
        faders.forEach(fader => {
            const rect = fader.getBoundingClientRect();
            if(rect.top < window.innerHeight) {
                fader.classList.add('visible');
            }
        });
    }, 100);
    // 3. Booking Form Logic
    const bookingForm = document.getElementById('bookingForm');
    if (bookingForm) {
        
        // Set minimum date to today
        const dateInput = document.getElementById('date');
        if(dateInput) {
            const today = new Date().toISOString().split('T')[0];
            dateInput.setAttribute('min', today);
        }
        bookingForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Basic Validation
            let isValid = true;
            
            const name = document.getElementById('fullName').value.trim();
            const email = document.getElementById('email').value.trim();
            const date = document.getElementById('date').value;
            const timeSlot = document.getElementById('timeSlot').value;
            const yogaType = document.getElementById('yogaType').value;
            // Email Regex
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            // Hide previous errors
            document.querySelectorAll('.error-msg').forEach(el => el.style.display = 'none');
            if (!name) {
                document.getElementById('nameError').style.display = 'block';
                isValid = false;
            }
            if (!email || !emailRegex.test(email)) {
                document.getElementById('emailError').style.display = 'block';
                isValid = false;
            }
            if (!date) {
                document.getElementById('dateError').style.display = 'block';
                isValid = false;
            }
            if (!timeSlot) {
                document.getElementById('timeError').style.display = 'block';
                isValid = false;
            }
            if (!yogaType) {
                document.getElementById('typeError').style.display = 'block';
                isValid = false;
            }
            if (isValid) {
                // If valid, save to localStorage
                const bookingData = {
                    id: Date.now(),
                    name,
                    email,
                    date,
                    timeSlot,
                    yogaType,
                    status: 'Confirmed'
                };
                let bookings = JSON.parse(localStorage.getItem('pragya_bookings')) || [];
                bookings.push(bookingData);
                localStorage.setItem('pragya_bookings', JSON.stringify(bookings));
                // Show success message
                document.getElementById('bookingSuccess').style.display = 'block';
                
                // Reset form
                bookingForm.reset();
                // Hide success message after 5 seconds
                setTimeout(() => {
                    document.getElementById('bookingSuccess').style.display = 'none';
                }, 5000);
            }
        });
    }
    // 4. Contact Form Logic
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = document.getElementById('contactName').value.trim();
            const email = document.getElementById('contactEmail').value.trim();
            const message = document.getElementById('contactMessage').value.trim();
            
            if(name && email && message) {
                // Just for demo, we'd normally send this to a backend
                document.getElementById('contactSuccess').style.display = 'block';
                contactForm.reset();
                
                setTimeout(() => {
                    document.getElementById('contactSuccess').style.display = 'none';
                }, 5000);
            }
        });
    }
});
// --- THEME SWITCHING LOGIC ---
function changeTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('selectedTheme', theme);
}

// Load saved theme on initial page load
document.addEventListener('DOMContentLoaded', () => {
    const savedTheme = localStorage.getItem('selectedTheme') || 'default';
    if(savedTheme !== 'default') {
        changeTheme(savedTheme);
    }
    const themeDropdown = document.getElementById('themeSelect');
    if (themeDropdown) {
        themeDropdown.value = savedTheme;
    }
});


// --- ENHANCED BOOKING VALIDATION ---
// Position: Find your form submit event listener and REPLACE it with this one.
// Ensure your form ID matches 'bookingForm' or change it here.
const bookingForm = document.getElementById('bookingForm');

if (bookingForm) {
    bookingForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        let isValid = true;
        const inputs = bookingForm.querySelectorAll('input[required], select[required]');
        
        inputs.forEach(input => {
            // Remove error styling if user fixed it
            input.classList.remove('invalid-input');
            
            // Check if blank
            if (!input.value.trim()) {
                isValid = false;
                input.classList.add('invalid-input'); // Highlights empty field
            }
        });

        if (isValid) {
            // 1. Remove any old success box if it exists
            let oldBox = document.getElementById('successMsgBox');
            if(oldBox) oldBox.remove();
            
            // 2. Generate new Success Box (Replacing alert)
            const successBox = document.createElement('div');
            successBox.id = 'successMsgBox';
            successBox.style.cssText = `
                background-color: #d4edda;
                color: #155724;
                padding: 1rem;
                border-radius: 8px;
                margin-top: 1.5rem;
                border: 1px solid #c3e6cb;
                text-align: center;
                animation: fadeIn 0.5s ease;
            `;
            successBox.innerHTML = `<strong>Booking Confirmed!</strong> Your session has been booked successfully!`;
            
            bookingForm.appendChild(successBox);
            
            // 3. Reset form manually
            bookingForm.reset();
            
            // Optional: Hide success message after 5 seconds
            setTimeout(() => {
                successBox.style.display = 'none';
            }, 5000);
        }
    });
}
document.addEventListener('DOMContentLoaded', () => {

    // Mobile Menu
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    if (hamburger) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
    }

    // Theme Load
    const savedTheme = localStorage.getItem('selectedTheme') || 'minimal-light';
    changeTheme(savedTheme);

    const dropdown = document.getElementById('themeSelect');
    if (dropdown) dropdown.value = savedTheme;

    // Booking Form
    const bookingForm = document.getElementById('bookingForm');

    if (bookingForm) {
        bookingForm.addEventListener('submit', function(e) {
            e.preventDefault();

            let isValid = true;
            const inputs = bookingForm.querySelectorAll('input, select');

            inputs.forEach(input => {
                input.classList.remove('invalid-input');

                if (!input.value.trim()) {
                    input.classList.add('invalid-input');
                    isValid = false;
                }
            });

            if (isValid) {
                let old = document.getElementById('successMsgBox');
                if (old) old.remove();

                const box = document.createElement('div');
                box.id = 'successMsgBox';
                box.innerHTML = `
                    <strong>Booking Confirmed!</strong><br>
                    Your Anti-Gravity Yoga session is successfully booked!
                `;

                box.style.cssText = `
                    background:#d4edda;
                    color:#155724;
                    padding:1rem;
                    border-radius:8px;
                    margin-top:1rem;
                    text-align:center;
                `;

                bookingForm.appendChild(box);
                bookingForm.reset();

                setTimeout(() => box.remove(), 5000);
            }
        });
    }
});

// Theme Change
function changeTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('selectedTheme', theme);
}