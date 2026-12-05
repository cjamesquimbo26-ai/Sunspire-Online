/* ==========================================================================
   Sunspire — Relics of Aethel | Website Script
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // ---- Active nav highlight based on current page ----
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach((link) => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  // ---- Mobile nav toggle ----
  const toggle = document.querySelector('.mobile-toggle');
  const navLinks = document.querySelector('.nav-links');
  if (toggle && navLinks) {
    toggle.addEventListener('click', () => {
      const open = navLinks.style.display === 'flex';
      navLinks.style.display = open ? 'none' : 'flex';
      navLinks.style.flexDirection = 'column';
      navLinks.style.position = 'absolute';
      navLinks.style.top = '64px';
      navLinks.style.left = '0';
      navLinks.style.right = '0';
      navLinks.style.background = 'rgba(6,13,26,0.95)';
      navLinks.style.padding = '16px';
      navLinks.style.borderTop = '1px solid var(--border)';
      navLinks.style.gap = '16px';
    });
  }

  // ---- Copy-to-clipboard helper for legal pages ----
  document.querySelectorAll('.btn-copy').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const targetId = btn.dataset.target;
      const el = document.getElementById(targetId);
      if (!el) return;
      const text = el.innerText || el.textContent || '';
      try {
        await navigator.clipboard.writeText(text);
        const original = btn.innerText;
        btn.innerText = 'Copied!';
        btn.classList.add('btn-primary');
        setTimeout(() => {
          btn.innerText = original;
          btn.classList.remove('btn-primary');
        }, 1600);
      } catch (err) {
        console.error('Copy failed', err);
      }
    });
  });

  // ---- Simple "delete request" form interception ----
  const deleteForm = document.getElementById('deletion-form');
  if (deleteForm) {
    deleteForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const btn = deleteForm.querySelector('button[type="submit"]');
      const original = btn.innerText;
      btn.innerText = 'Request Sent';
      btn.classList.add('btn-primary');
      setTimeout(() => {
        btn.innerText = original;
        btn.classList.remove('btn-primary');
        deleteForm.reset();
      }, 2000);
    });
  }

  // ---- Contact / bug report form interception ----
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const btn = contactForm.querySelector('button[type="submit"]');
      const original = btn.innerText;
      btn.innerText = 'Sending…';
      btn.disabled = true;
      // Compose a mailto link with all form details
      const name = document.getElementById('contact-name').value;
      const email = document.getElementById('contact-email').value;
      const subject = document.getElementById('contact-subject').value;
      const version = document.getElementById('contact-version').value;
      const device = document.getElementById('contact-device').value;
      const message = document.getElementById('contact-message').value;

      const body = [
        `Name: ${name || '(not provided)'}`,
        `Email: ${email}`,
        `Subject: ${subject}`,
        `Game version: ${version || '(not provided)'}`,
        `Device / Android: ${device || '(not provided)'}`,
        '',
        'Message:',
        message,
        '',
        '---',
        'Sent from Sunspire companion website contact form.'
      ].join('%0A');

      const mailto = `mailto:cjamesquimbo26@gmail.com?subject=[Sunspire] ${encodeURIComponent(subject)}&body=${body}`;
      window.location.href = mailto;

      btn.innerText = 'Opened Email App';
      btn.classList.add('btn-primary');
      setTimeout(() => {
        btn.innerText = original;
        btn.classList.remove('btn-primary');
        btn.disabled = false;
        contactForm.reset();
      }, 2000);
    });
  }
});