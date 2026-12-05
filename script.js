/* ==========================================================================
   Sunspire — Relics of Aethel | Website Script
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // ---- Active nav highlight based on current page ----
  // Works with both "/about.html" and pretty URLs like "/about" or "/about/".
  const normalize = (path) => {
    let page = (path || '').split('?')[0].split('#')[0];
    page = page.replace(/\/+$/, '').split('/').pop() || 'index';
    return page.replace(/\.html?$/i, '') || 'index';
  };
  const currentPage = normalize(window.location.pathname);
  document.querySelectorAll('.nav-links a').forEach((link) => {
    if (normalize(link.getAttribute('href')) === currentPage) {
      link.classList.add('active');
      link.setAttribute('aria-current', 'page');
    } else {
      link.classList.remove('active');
    }
  });

  // ---- Mobile nav toggle ----
  const toggle = document.querySelector('.mobile-toggle');
  const navLinks = document.querySelector('.nav-links');
  if (toggle && navLinks) {
    const setOpen = (open) => {
      navLinks.classList.toggle('open', open);
      document.body.classList.toggle('nav-open', open);
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    };
    const isOpen = () => navLinks.classList.contains('open');

    toggle.addEventListener('click', (e) => {
      e.stopPropagation();
      setOpen(!isOpen());
    });

    // Close after choosing a link
    navLinks.addEventListener('click', (e) => {
      if (e.target.closest && e.target.closest('a')) setOpen(false);
    });

    // Close when tapping/clicking outside the menu
    document.addEventListener('click', (e) => {
      if (isOpen() && !navLinks.contains(e.target) && !toggle.contains(e.target)) setOpen(false);
    });

    // Close with Escape
    document.addEventListener('keydown', (e) => {
      if ((e.key === 'Escape' || e.key === 'Esc') && isOpen()) {
        setOpen(false);
        toggle.focus();
      }
    });

    // Reset when the screen grows past the mobile breakpoint (rotation, resize)
    const desktopQuery = window.matchMedia ? window.matchMedia('(min-width: 861px)') : null;
    const onBreakpoint = () => { if (desktopQuery && desktopQuery.matches) setOpen(false); };
    if (desktopQuery) {
      if (desktopQuery.addEventListener) desktopQuery.addEventListener('change', onBreakpoint);
      else if (desktopQuery.addListener) desktopQuery.addListener(onBreakpoint);
    }
  }

  // Clipboard with fallback for older browsers / non-secure contexts
  const copyText = (text) => {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text);
    }
    return new Promise((resolve, reject) => {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.top = '-1000px';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      ta.setSelectionRange(0, text.length);
      let ok = false;
      try { ok = document.execCommand('copy'); } catch (err) { ok = false; }
      document.body.removeChild(ta);
      if (ok) resolve(); else reject(new Error('Copy not supported'));
    });
  };

  // ---- Copy-to-clipboard helper for legal pages ----
  document.querySelectorAll('.btn-copy').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const targetId = btn.dataset.target;
      const el = document.getElementById(targetId);
      if (!el) return;
      const text = el.innerText || el.textContent || '';
      try {
        await copyText(text);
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