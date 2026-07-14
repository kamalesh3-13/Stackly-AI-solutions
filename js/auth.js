/* ---------- STACKLY AUTH (front-end demo) ----------
   No backend is wired up yet, so this simply validates the
   fields client-side. Any correctly formatted email + password
   combination is accepted for the login form. */

(function () {
  const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function showMsg(el, text, type) {
    el.textContent = text;
    el.className = 'auth-msg show ' + type;
  }

  const loginForm = document.getElementById('loginForm');
  if (loginForm) {
    const msg = document.getElementById('authMsg');
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const password = document.getElementById('password').value;

      if (name.length < 2) {
        showMsg(msg, 'Enter your name.', 'error');
        return;
      }
      if (!emailRe.test(email)) {
        showMsg(msg, 'Enter a valid email address.', 'error');
        return;
      }
      if (password.length < 1) {
        showMsg(msg, 'Enter your password.', 'error');
        return;
      }

      try {
        localStorage.setItem('stackly_user_name', name);
        localStorage.setItem('stackly_user_email', email);
      } catch (err) { /* storage unavailable, continue anyway */ }

      showMsg(msg, 'Logged in — redirecting to your dashboard…', 'success');
      const btn = loginForm.querySelector('button[type="submit"]');
      btn.disabled = true;
      btn.textContent = 'Logging in…';
      setTimeout(() => { window.location.href = 'dashboard.html'; }, 900);
    });
  }

  const registerForm = document.getElementById('registerForm');
  if (registerForm) {
    const msg = document.getElementById('authMsg');
    registerForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const password = document.getElementById('password').value;
      const confirm = document.getElementById('confirm').value;

      if (name.length < 2) {
        showMsg(msg, 'Enter your full name.', 'error');
        return;
      }
      if (!emailRe.test(email)) {
        showMsg(msg, 'Enter a valid email address.', 'error');
        return;
      }
      if (password.length < 6) {
        showMsg(msg, 'Password must be at least 6 characters.', 'error');
        return;
      }
      if (password !== confirm) {
        showMsg(msg, 'Passwords do not match.', 'error');
        return;
      }

      showMsg(msg, 'Account created — you can now log in.', 'success');
      const btn = registerForm.querySelector('button[type="submit"]');
      btn.disabled = true;
      btn.textContent = 'Account created';
      setTimeout(() => { window.location.href = 'login.html'; }, 1100);
    });
  }

  // ---------- Dashboard: greet the logged-in user by name ----------
  const welcomeHeading = document.getElementById('welcomeHeading');
  if (welcomeHeading) {
    let storedName = '';
    try { storedName = localStorage.getItem('stackly_user_name') || ''; } catch (err) { /* ignore */ }

    if (!storedName) {
      // No session found — send them back to log in.
      window.location.href = 'login.html';
    } else {
      const firstName = storedName.split(' ')[0];
      welcomeHeading.textContent = `Welcome back, ${firstName}.`;

      document.querySelectorAll('.js-user-name').forEach((el) => { el.textContent = storedName; });
      document.querySelectorAll('.js-user-initial').forEach((el) => { el.textContent = firstName.charAt(0).toUpperCase(); });
    }

    document.querySelectorAll('.js-logout-link').forEach((logoutLink) => {
      logoutLink.addEventListener('click', (e) => {
        e.preventDefault();
        try {
          localStorage.removeItem('stackly_user_name');
          localStorage.removeItem('stackly_user_email');
        } catch (err) { /* ignore */ }
        window.location.href = 'index.html';
      });
    });

    // Time-of-day greeting
    const greetingEl = document.querySelector('.js-greeting');
    if (greetingEl) {
      const hour = new Date().getHours();
      const greeting = hour < 12 ? 'Good morning! 👋' : hour < 18 ? 'Good afternoon! 👋' : 'Good evening! 👋';
      greetingEl.textContent = greeting;
    }

    // Today's date, formatted like "Tuesday, 14 July 2026"
    const dateEl = document.querySelector('.js-date');
    if (dateEl) {
      dateEl.textContent = new Date().toLocaleDateString('en-US', {
        weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'
      });
    }

    // Mobile sidebar toggle
    const sidebar = document.getElementById('dash2Sidebar');
    const toggle = document.getElementById('dash2Toggle');
    const overlay = document.getElementById('dash2Overlay');
    if (sidebar && toggle && overlay) {
      const closeSidebar = () => {
        sidebar.classList.remove('open');
        toggle.classList.remove('open');
        overlay.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      };
      const openSidebar = () => {
        sidebar.classList.add('open');
        toggle.classList.add('open');
        overlay.classList.add('open');
        toggle.setAttribute('aria-expanded', 'true');
      };
      toggle.addEventListener('click', () => {
        sidebar.classList.contains('open') ? closeSidebar() : openSidebar();
      });
      overlay.addEventListener('click', closeSidebar);
      sidebar.querySelectorAll('a').forEach((a) => a.addEventListener('click', closeSidebar));
    }
  }
})();
