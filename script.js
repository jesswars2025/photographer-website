// Form validation and submission handling
document.addEventListener('DOMContentLoaded', function() {
    const bookingForm = document.getElementById('booking-form');
    const bookButtons = document.querySelectorAll('.book-button');
    const packageSelect = document.getElementById('package');

    // Set minimum date to today
    const dateInput = document.getElementById('date');
    const today = new Date().toISOString().split('T')[0];
    dateInput.setAttribute('min', today);
    
    // Set maximum date to December 31st of current year
    const currentYear = new Date().getFullYear();
    const maxDate = `${currentYear}-12-31`;
    dateInput.setAttribute('max', maxDate);

    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Package selection from buttons
    bookButtons.forEach(button => {
        button.addEventListener('click', function() {
            const selectedPackage = this.getAttribute('data-package');
            packageSelect.value = selectedPackage;
            
            // Scroll to booking form
            document.getElementById('booking').scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
            
            // Highlight the selected package
            packageSelect.focus();
        });
    });

    // Form validation
    function validateForm() {
        let isValid = true;
        const formData = new FormData(bookingForm);
        
        // Required field validation
        const requiredFields = ['name', 'email', 'phone', 'package', 'date', 'time', 'group-size', 'agreement'];
        
        requiredFields.forEach(fieldName => {
            const field = document.getElementById(fieldName === 'group-size' ? 'group-size' : fieldName);
            const errorDiv = document.getElementById(fieldName === 'group-size' ? 'group-size-error' : fieldName + '-error');
            
            // Remove existing error message
            if (errorDiv) {
                errorDiv.remove();
            }
            
            let fieldValid = true;
            
            if (fieldName === 'agreement') {
                if (!field.checked) {
                    fieldValid = false;
                }
            } else {
                if (!field.value.trim()) {
                    fieldValid = false;
                }
                
                // Email validation
                if (fieldName === 'email' && field.value.trim()) {
                    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                    if (!emailRegex.test(field.value.trim())) {
                        fieldValid = false;
                        createErrorElement(field, 'Please enter a valid email address.');
                    }
                }
                
                // Phone validation
                if (fieldName === 'phone' && field.value.trim()) {
                    const phoneRegex = /^[\d\s\-\+\(\)]+$/;
                    if (!phoneRegex.test(field.value.trim()) || field.value.trim().replace(/\D/g, '').length < 10) {
                        fieldValid = false;
                        createErrorElement(field, 'Please enter a valid UK phone number.');
                    }
                }
            }
            
            if (!fieldValid && !errorDiv) {
                createErrorElement(field, fieldName === 'agreement' ? 'You must agree to the terms to continue.' : 'This field is required.');
                isValid = false;
            }
        });
        
        return isValid;
    }

    function createErrorElement(field, message) {
        const errorDiv = document.createElement('div');
        errorDiv.className = 'error-message';
        errorDiv.textContent = message;
        errorDiv.style.color = '#e74c3c';
        errorDiv.style.fontSize = '0.9rem';
        errorDiv.style.marginTop = '0.5rem';
        
        field.parentNode.style.position = 'relative';
        field.parentNode.appendChild(errorDiv);
        
        // Add error styling to input
        field.style.borderColor = '#e74c3c';
        
        // Remove error styling on input
        field.addEventListener('input', function() {
            field.style.borderColor = '#ddd';
            if (errorDiv.parentNode) {
                errorDiv.remove();
            }
        }, { once: true });
    }

    // Form submission
    bookingForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        if (!validateForm()) {
            // Scroll to first error
            const firstError = document.querySelector('.error-message');
            if (firstError) {
                firstError.scrollIntoView({
                    behavior: 'smooth',
                    block: 'center'
                });
            }
            return;
        }
        
        // Collect form data
        const formData = new FormData(bookingForm);
        const bookingData = {
            name: formData.get('name'),
            email: formData.get('email'),
            phone: formData.get('phone'),
            package: formData.get('package'),
            date: formData.get('date'),
            time: formData.get('time'),
            groupSize: formData.get('groupSize'),
            specialRequests: formData.get('specialRequests'),
            agreement: formData.get('agreement')
        };
        
        // Show success message
        showSuccessMessage(bookingData);
    });

    function showSuccessMessage(bookingData) {
        // Hide the form
        bookingForm.style.display = 'none';
        
        // Create success message
        const successContainer = document.createElement('div');
        successContainer.className = 'success-message-container';
        successContainer.innerHTML = `
            <div class="success-content">
                <h2>🎄 Booking Request Submitted!</h2>
                <p>Thank you for your booking request, ${bookingData.name}!</p>
                <div class="booking-summary">
                    <h3>Your Booking Details:</h3>
                    <ul>
                        <li><strong>Package:</strong> ${bookingData.package} Package</li>
                        <li><strong>Date:</strong> ${formatDate(bookingData.date)}</li>
                        <li><strong>Time:</strong> ${bookingData.time}</li>
                        <li><strong>Group Size:</strong> ${bookingData.groupSize} people</li>
                    </ul>
                </div>
                <p class="next-steps">
                    You will receive a confirmation email at ${bookingData.email} within 24 hours 
                    with payment instructions for your 50% deposit to secure your booking.
                </p>
                <p class="contact-info">
                    If you have any questions, please contact us at:<br>
                    📧 hello@scottishholidayphotos.com<br>
                    📞 0141 123 4567
                </p>
                <button class="new-booking-btn" onclick="location.reload()">Make Another Booking</button>
            </div>
        `;
        
        // Add styles for success message
        successContainer.style.cssText = `
            background-color: white;
            padding: 3rem;
            border-radius: 10px;
            box-shadow: 0 5px 15px rgba(0,0,0,0.1);
            text-align: center;
            max-width: 600px;
            margin: 2rem auto;
        `;
        
        const successContent = successContainer.querySelector('.success-content');
        successContent.querySelector('h2').style.cssText = `
            color: #27ae60;
            font-size: 2rem;
            margin-bottom: 1rem;
        `;
        
        const bookingSummary = successContainer.querySelector('.booking-summary');
        bookingSummary.style.cssText = `
            background-color: #f8f9fa;
            padding: 1.5rem;
            border-radius: 8px;
            margin: 2rem 0;
            text-align: left;
        `;
        
        const newBookingBtn = successContainer.querySelector('.new-booking-btn');
        newBookingBtn.style.cssText = `
            background-color: #e74c3c;
            color: white;
            border: none;
            padding: 12px 25px;
            border-radius: 5px;
            cursor: pointer;
            font-size: 1rem;
            font-weight: bold;
            margin-top: 1rem;
        `;
        
        // Insert success message after the form's parent container
        bookingForm.parentNode.appendChild(successContainer);
        
        // In a real application, you would send this data to a server
        console.log('Booking data submitted:', bookingData);
    }

    function formatDate(dateString) {
        const options = { year: 'numeric', month: 'long', day: 'numeric' };
        return new Date(dateString).toLocaleDateString('en-GB', options);
    }

    // Add input formatting for phone number
    const phoneInput = document.getElementById('phone');
    phoneInput.addEventListener('input', function(e) {
        // Allow only digits, spaces, parentheses, hyphens, and plus
        this.value = this.value.replace(/[^\d\s\-\+\(\)]/g, '');
    });

    // Add some animation effects
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe sections for scroll animations
    document.querySelectorAll('section').forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(section);
    });
});
