/* ============================================================
   Moon Glass Login UI Template — script.js
   Handles: show/hide password, form validation, loading state
   ============================================================ */

'use strict';

/* ── 1. ELEMENT REFERENCES ───────────────────────────────────── */
// Grab all the DOM nodes we'll interact with.
const form        = document.getElementById('loginForm');
const emailInput  = document.getElementById('email');
const passwordInput = document.getElementById('password');
const togglePwBtn = document.getElementById('togglePw');
const eyeOpen     = document.querySelector('.eye-open');
const eyeClosed   = document.querySelector('.eye-closed');
const loginBtn    = document.getElementById('loginBtn');
const emailError  = document.getElementById('emailError');
const passwordError = document.getElementById('passwordError');


/* ── 2. SHOW / HIDE PASSWORD ─────────────────────────────────── */
// Toggles the password field between text and password type,
// and swaps the eye icon to match.
togglePwBtn.addEventListener('click', () => {
  const isHidden = passwordInput.type === 'password';

  // Flip the input type
  passwordInput.type = isHidden ? 'text' : 'password';

  // Swap icons
  eyeOpen.style.display   = isHidden ? 'none'  : 'block';
  eyeClosed.style.display = isHidden ? 'block' : 'none';

  // Update ARIA attribute so screen readers announce the state
  togglePwBtn.setAttribute('aria-pressed', isHidden ? 'true' : 'false');
  togglePwBtn.setAttribute(
    'aria-label',
    isHidden ? 'Hide password' : 'Show password'
  );
});


/* ── 3. INLINE VALIDATION HELPERS ────────────────────────────── */

/**
 * showError — marks a field as invalid and displays a message.
 * @param {HTMLElement} input   - The <input> element
 * @param {HTMLElement} errorEl - The <span> that shows the message
 * @param {string}      message - Human-readable error text
 */
function showError(input, errorEl, message) {
  errorEl.textContent = message;
  input.closest('.input-wrap').classList.add('has-error');
  input.setAttribute('aria-invalid', 'true');
}

/**
 * clearError — removes error state from a field.
 * @param {HTMLElement} input
 * @param {HTMLElement} errorEl
 */
function clearError(input, errorEl) {
  errorEl.textContent = '';
  input.closest('.input-wrap').classList.remove('has-error');
  input.removeAttribute('aria-invalid');
}

/**
 * isValidEmail — simple regex for common email patterns.
 * @param {string} val
 * @returns {boolean}
 */
function isValidEmail(val) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim());
}


/* ── 4. REAL-TIME VALIDATION (on input) ─────────────────────── */
// Clear the error as soon as the user starts correcting their input.
emailInput.addEventListener('input', () => {
  if (isValidEmail(emailInput.value)) {
    clearError(emailInput, emailError);
  }
});

passwordInput.addEventListener('input', () => {
  if (passwordInput.value.length >= 6) {
    clearError(passwordInput, passwordError);
  }
});


/* ── 5. FORM SUBMIT HANDLER ──────────────────────────────────── */
form.addEventListener('submit', async (e) => {
  // Always prevent the default browser submit
  e.preventDefault();

  let valid = true;

  // --- Validate email ---
  if (!emailInput.value.trim()) {
    showError(emailInput, emailError, 'Please enter your email address.');
    valid = false;
  } else if (!isValidEmail(emailInput.value)) {
    showError(emailInput, emailError, 'Please enter a valid email address.');
    valid = false;
  } else {
    clearError(emailInput, emailError);
  }

  // --- Validate password ---
  if (!passwordInput.value) {
    showError(passwordInput, passwordError, 'Please enter your password.');
    valid = false;
  } else if (passwordInput.value.length < 6) {
    showError(passwordInput, passwordError, 'Password must be at least 6 characters.');
    valid = false;
  } else {
    clearError(passwordInput, passwordError);
  }

  // If validation failed, stop here
  if (!valid) return;

  // ── LOADING STATE ──────────────────────────────────────────
  // Show spinner while we (pretend to) call the server.
  loginBtn.classList.add('loading');

  try {
    // ---------------------------------------------------------
    // TODO: Replace this mock delay with your real API call.
    // Example:
    //   const res = await fetch('/api/login', {
    //     method: 'POST',
    //     headers: { 'Content-Type': 'application/json' },
    //     body: JSON.stringify({
    //       email: emailInput.value.trim(),
    //       password: passwordInput.value,
    //       remember: document.getElementById('rememberMe').checked
    //     })
    //   });
    //   if (!res.ok) throw new Error('Invalid credentials');
    //   const data = await res.json();
    //   window.location.href = data.redirect || '/dashboard';
    // ---------------------------------------------------------

    await mockApiCall(1800); // Simulated 1.8 s network delay

    // Success — redirect or show success UI
    handleLoginSuccess();

  } catch (err) {
    // Show a server-level error (e.g. wrong password from API)
    showError(passwordInput, passwordError, err.message || 'Invalid email or password.');
  } finally {
    // Always remove loading state
    loginBtn.classList.remove('loading');
  }
});


/* ── 6. MOCK API CALL ─────────────────────────────────────────── */
// Simulates a network request. Delete this in production.
function mockApiCall(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}


/* ── 7. SUCCESS HANDLER ───────────────────────────────────────── */
// Called after a successful login. Replace with your redirect logic.
function handleLoginSuccess() {
  loginBtn.querySelector('.btn-text').textContent = '✓ Signed in!';
  loginBtn.style.background = 'linear-gradient(135deg, #34d399, #059669)';

  // Simulate redirect after a short pause
  setTimeout(() => {
    // window.location.href = '/dashboard';  // ← uncomment for real use
    alert('Login successful! Redirect to dashboard here.');
    // Reset button for demo purposes
    loginBtn.querySelector('.btn-text').textContent = 'Sign in';
    loginBtn.style.background = '';
  }, 1200);
}


/* ── 8. SOCIAL BUTTON HANDLERS ───────────────────────────────── */
// Attach click events to Google and Discord buttons.
document.querySelectorAll('.social-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    const provider = btn.getAttribute('aria-label').replace('Continue with ', '');
    // TODO: Integrate OAuth — e.g. window.location.href = `/auth/${provider.toLowerCase()}`;
    alert(`${provider} OAuth flow goes here.`);
  });
});


/* ── 9. KEYBOARD ACCESSIBILITY ───────────────────────────────── */
// Allow Enter key to activate custom buttons (social, toggle).
document.querySelectorAll('.social-btn, .toggle-pw').forEach((btn) => {
  btn.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') btn.click();
  });
});