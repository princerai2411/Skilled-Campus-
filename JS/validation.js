/**
 * Skilledcampus - validation.js
 * Comprehensive form and input validation helpers.
 */

const Validation = {
  isValidEmail(email) {
    if (!email) return false;
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(String(email).trim().toLowerCase());
  },

  isValidPassword(password) {
    return typeof password === 'string' && password.trim().length >= 6;
  },

  isPositiveNumber(num) {
    const val = parseFloat(num);
    return !isNaN(val) && val > 0;
  },

  isFutureDate(dateString) {
    if (!dateString) return false;
    const inputDate = new Date(dateString);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return inputDate >= today;
  },

  sanitize(str) {
    if (typeof str !== 'string') return '';
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  },

  showError(inputElement, message) {
    if (!inputElement) return;
    inputElement.classList.add('is-invalid');
    let feedback = inputElement.parentElement.querySelector('.invalid-feedback');
    if (!feedback) {
      feedback = document.createElement('div');
      feedback.className = 'invalid-feedback';
      inputElement.parentElement.appendChild(feedback);
    }
    feedback.textContent = message;
    feedback.style.display = 'block';
  },

  clearError(inputElement) {
    if (!inputElement) return;
    inputElement.classList.remove('is-invalid');
    const feedback = inputElement.parentElement.querySelector('.invalid-feedback');
    if (feedback) {
      feedback.style.display = 'none';
      feedback.textContent = '';
    }
  },

  clearAllErrors(formElement) {
    if (!formElement) return;
    const invalids = formElement.querySelectorAll('.is-invalid');
    invalids.forEach(el => el.classList.remove('is-invalid'));
    const feedbacks = formElement.querySelectorAll('.invalid-feedback');
    feedbacks.forEach(el => {
      el.style.display = 'none';
      el.textContent = '';
    });
  }
};

window.Validation = Validation;
