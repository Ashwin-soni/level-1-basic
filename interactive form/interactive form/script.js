document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('userForm');
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const phoneInput = document.getElementById('phone');
    const passwordInput = document.getElementById('password');
    const nameError = document.getElementById('nameError');
    const emailError = document.getElementById('emailError');
    const phoneError = document.getElementById('phoneError');
    const passwordError = document.getElementById('passwordError');
    const successMessage = document.getElementById('successMessage');

    // Validation functions
    function validateName() {
        if (nameInput.value.trim() === '') {
            nameError.textContent = 'Name is required.';
            return false;
        }
        nameError.textContent = '';
        return true;
    }

    function validateEmail() {
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (emailInput.value.trim() === '') {
            emailError.textContent = 'Email is required.';
            return false;
        } else if (!emailPattern.test(emailInput.value.trim())) {
            emailError.textContent = 'Please enter a valid email address.';
            return false;
        }
        emailError.textContent = '';
        return true;
    }

    function validatePhone() {
        const phonePattern = /^\+?\d{10,15}$/;
        if (phoneInput.value.trim() === '') {
            phoneError.textContent = 'Phone number is required.';
            return false;
        } else if (!phonePattern.test(phoneInput.value.trim())) {
            phoneError.textContent = 'Please enter a valid phone number.';
            return false;
        }
        phoneError.textContent = '';
        return true;
    }

    function validatePassword() {
        // At least 8 chars, 1 uppercase, 1 lowercase, 1 number
        const passwordPattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;
        if (passwordInput.value.trim() === '') {
            passwordError.textContent = 'Password is required.';
            return false;
        } else if (!passwordPattern.test(passwordInput.value.trim())) {
            passwordError.textContent = 'Password must be at least 8 characters, include uppercase, lowercase, and a number.';
            return false;
        }
        passwordError.textContent = '';
        return true;
    }

    // Real-time validation
    nameInput.addEventListener('input', validateName);
    emailInput.addEventListener('input', validateEmail);
    phoneInput.addEventListener('input', validatePhone);
    passwordInput.addEventListener('input', validatePassword);

    // Focus and blur events for better UX
    [nameInput, emailInput, phoneInput, passwordInput].forEach(input => {
        input.addEventListener('focus', function() {
            this.classList.add('input-focus');
        });
        input.addEventListener('blur', function() {
            this.classList.remove('input-focus');
            // Validate on blur
            switch(this.id) {
                case 'name': validateName(); break;
                case 'email': validateEmail(); break;
                case 'phone': validatePhone(); break;
                case 'password': validatePassword(); break;
            }
        });
    });

    // Form submission
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        const isNameValid = validateName();
        const isEmailValid = validateEmail();
        const isPhoneValid = validatePhone();
        const isPasswordValid = validatePassword();
        if (isNameValid && isEmailValid && isPhoneValid && isPasswordValid) {
            successMessage.textContent = 'Registration successful!';
            form.reset();
            setTimeout(() => {
                successMessage.textContent = '';
            }, 3000);
        } else {
            successMessage.textContent = '';
        }
    });
});
