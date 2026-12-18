/* =================================
   SGT CREATIVE HUB
   COMPLETE JAVASCRIPT
================================= */

// 1. Smooth navigation
document.querySelectorAll('nav a, .logo, .nav-btn, .main-btn')
.forEach(function(link) {
    link.addEventListener('click', function(event) {
        const target = document.querySelector(
            this.getAttribute('href')
        );

        if (target) {
            event.preventDefault();
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});


// 2. Booking form
const bookingForm = document.getElementById('bookingForm');

if (bookingForm) {

    bookingForm.addEventListener('submit', function(event) {

        event.preventDefault();

        // Collect customer information
        const name = document.getElementById('clientName').value.trim();
        const phone = document.getElementById('clientPhone').value.trim();
        const email = document.getElementById('clientEmail').value.trim();
        const service = document.getElementById('service').value;
        const details = document.getElementById('projectDetails').value.trim();

        // Check that all fields are filled
        if (!name || !phone || !email || !service || !details) {
            alert('Please complete all the booking fields.');
            return;
        }

        // Create booking message
        const message = `
SGT CREATIVE HUB - NEW BOOKING

Customer Name: ${name}

WhatsApp Number: ${phone}

Email Address: ${email}

Service Requested: ${service}

Project Description:
${details}

Thank you for choosing SGT Creative Hub.
        `;

        // Business contact details
        const whatsappNumber = '2348146694036';
        const businessEmail = 'geraldamande5@gmail.com';

        // Prepare WhatsApp booking
        const whatsappLink =
            'https://wa.me/' + whatsappNumber +
            '?text=' + encodeURIComponent(message);

        // Prepare email booking
        const emailLink =
            'mailto:' + businessEmail +
            '?subject=' + encodeURIComponent('New SGT Creative Hub Booking') +
            '&body=' + encodeURIComponent(message);

        // Ask customer where to send booking
        const choice = confirm(
            'Your booking is ready!\n\n' +
            'Press OK to continue to WhatsApp.\n' +
            'Press Cancel to continue to Email.'
        );

        if (choice) {
            window.open(whatsappLink, '_blank');
        } else {
            window.location.href = emailLink;
        }

    });

}


// 3. Welcome message
console.log('Welcome to SGT CREATIVE HUB!');

// 4. Back-to-top support
window.addEventListener('scroll', function() {
    if (window.scrollY > 500) {
        document.body.classList.add('scrolled');
    } else {
        document.body.classList.remove('scrolled');
    }
});