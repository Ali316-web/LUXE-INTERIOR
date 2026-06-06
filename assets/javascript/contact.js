document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('contactForm');
  const successMessage = document.getElementById('successMessage');

  function validateEmail(email) {
    // Improved email regex validation
    const re = /^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/;
    return re.test(email);
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    // Clear previous errors
    const errors = form.querySelectorAll('.error-message');
    errors.forEach(error => {
      error.style.display = 'none';
      error.removeAttribute('role'); // Remove role when hidden
    });

    let valid = true;

    // Validate name
    const nameInput = form.elements['name'];
    if (!nameInput.value.trim()) {
      const nameError = document.getElementById('nameError');
      nameError.style.display = 'block';
      nameError.setAttribute('role', 'alert'); // Add role for screen readers
      valid = false;
    }

    // Validate email
    const emailInput = form.elements['email'];
    if (!emailInput.value.trim() || !validateEmail(emailInput.value.trim())) {
      const emailError = document.getElementById('emailError');
      emailError.style.display = 'block';
      emailError.setAttribute('role', 'alert');
      valid = false;
    }

    // Validate subject
    const subjectInput = form.elements['subject'];
    if (!subjectInput.value.trim()) {
      const subjectError = document.getElementById('subjectError');
      subjectError.style.display = 'block';
      subjectError.setAttribute('role', 'alert');
      valid = false;
    }

    // Validate message
    const messageInput = form.elements['message'];
    if (!messageInput.value.trim()) {
      const messageError = document.getElementById('messageError');
      messageError.style.display = 'block';
      messageError.setAttribute('role', 'alert');
      valid = false;
    }

    if (valid) {
      // Simulate form submission success
      form.style.display = 'none';
      successMessage.style.display = 'block';
      successMessage.focus();

      // Clear form fields
      form.reset();
    }
  });
});