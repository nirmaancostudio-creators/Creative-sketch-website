/* ============================================================
   FORM.JS — Validation + Formspree submission
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ---- Commission Form ---- */
  const commissionForm = document.getElementById('commission-form');

  if (commissionForm) {
    const fields = {
      name: { el: commissionForm.querySelector('#field-name'), error: commissionForm.querySelector('#error-name') },
      email: { el: commissionForm.querySelector('#field-email'), error: commissionForm.querySelector('#error-email') },
      message: { el: commissionForm.querySelector('#field-message'), error: commissionForm.querySelector('#error-message') }
    };

    const submitBtn = commissionForm.querySelector('.form-submit-btn');
    const successMsg = document.getElementById('form-success');

    function validateEmail(email) {
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }

    function showError(field, message) {
      if (field.error) {
        field.error.textContent = `↳ ${message}`;
        field.error.classList.add('visible');
        field.el.style.borderBottomColor = 'var(--accent)';
      }
    }

    function clearError(field) {
      if (field.error) {
        field.error.classList.remove('visible');
        field.el.style.borderBottomColor = '';
      }
    }

    function validateForm() {
      let isValid = true;

      // Clear all errors
      Object.values(fields).forEach(f => clearError(f));

      // Name
      if (!fields.name.el.value.trim()) {
        showError(fields.name, 'A name is required to begin the commission');
        isValid = false;
      }

      // Email
      if (!fields.email.el.value.trim()) {
        showError(fields.email, 'Your email is needed for correspondence');
        isValid = false;
      } else if (!validateEmail(fields.email.el.value)) {
        showError(fields.email, 'This doesn\'t look like a valid email address');
        isValid = false;
      }

      // Message
      if (!fields.message.el.value.trim() || fields.message.el.value.trim().length < 10) {
        showError(fields.message, 'Tell me more — at least a few words about your vision');
        isValid = false;
      }

      return isValid;
    }

    // Real-time validation on blur
    Object.values(fields).forEach(field => {
      if (field.el) {
        field.el.addEventListener('blur', () => {
          if (!field.el.value.trim()) {
            // Don't show error on empty blur unless form was submitted
          }
          clearError(field);
        });
      }
    });

    commissionForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      if (!validateForm()) return;

      // Loading state
      submitBtn.classList.add('submitting');
      submitBtn.disabled = true;
      submitBtn.querySelector('span').textContent = 'SENDING...';

      try {
        const formData = new FormData(commissionForm);
        const response = await fetch(commissionForm.action, {
          method: 'POST',
          body: formData,
          headers: { 'Accept': 'application/json' }
        });

        if (response.ok) {
          commissionForm.style.display = 'none';
          if (successMsg) {
            successMsg.classList.add('visible');
            successMsg.classList.add('form-success');
          }
        } else {
          throw new Error('Submission failed');
        }
      } catch (err) {
        submitBtn.classList.remove('submitting');
        submitBtn.disabled = false;
        submitBtn.querySelector('span').textContent = 'SEND COMMISSION';

        // Show generic error
        const errorDiv = document.getElementById('form-general-error');
        if (errorDiv) {
          errorDiv.textContent = '↳ Something went wrong. Please try again or email directly.';
          errorDiv.classList.add('visible');
        }
      }
    });
  }

  /* ---- Email Signup Form ---- */
  const emailSignupForm = document.getElementById('email-signup-form');
  if (emailSignupForm) {
    emailSignupForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = emailSignupForm.querySelector('.email-signup-input');
      const btn = emailSignupForm.querySelector('.email-signup-btn');
      if (input && input.value && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value)) {
        btn.textContent = 'SUBSCRIBED ✓';
        btn.style.color = '#4CAF50';
        input.disabled = true;
        input.style.opacity = '0.5';
      }
    });
  }

});
