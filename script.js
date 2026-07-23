const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navlinks');

navToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('is-open');
    navToggle.classList.toggle('is-active', isOpen);
    navToggle.setAttribute('aria-expanded', isOpen);
});
document.querySelectorAll('[data-close]').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('is-open');
        navToggle.classList.remove('is-active');
        navToggle.setAttribute('aria-expanded', 'false');
    });
});

function setGreeting() {
    const hour = new Date().getHours();
    const greetingEl = document.getElementById('greeting');
    let greeting = 'Hello';
    if (hour < 12) greeting = 'Good morning';
    else if (hour < 18) greeting = 'Good afternoon';
    else greeting = 'Good evening';
    greetingEl.textContent = greeting;
}
setGreeting();

function typeInto(el, text, speed = 45) {
  return new Promise(resolve => {
    let i = 0;
    el.textContent = '';
    const timer = setInterval(() => {
      el.textContent += text.charAt(i);
      i++;
      if (i >= text.length) {
        clearInterval(timer);
        resolve();
      }
    }, speed);
  });
}

function revealLine(lineEl) {
  lineEl.classList.remove('line--pending');
}

async function runTerminal() {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const commands = document.querySelectorAll('.cmd');
  const out1 = document.getElementById('out1');
  const out2 = document.getElementById('out2');
  const lines = document.querySelectorAll('.line');

  const whoamiOutput = 'Alice Kamuru - IT student at KABARAK University.\nLearning web development and networking.';
  const focusOutput = 'Building websites with HTML, CSS and JavaScript.\nAlso learning VB.NET and Cisco Packet Tracer.';

  if (reduceMotion) {
    commands[0].textContent = commands[0].dataset.text;
    commands[1].textContent = commands[1].dataset.text;
    out1.textContent = whoamiOutput;
    out2.textContent = focusOutput;
    lines.forEach(revealLine);
    return;
  }

  await typeInto(commands[0], commands[0].dataset.text, 60);
  out1.textContent = whoamiOutput;
  await new Promise(r => setTimeout(r, 500));

  revealLine(lines[1]);
  await typeInto(commands[1], commands[1].dataset.text, 60);
  out2.textContent = focusOutput;
  await new Promise(r => setTimeout(r, 300));

  revealLine(lines[2]);
}

const terminal = document.getElementById('terminal');
let terminalHasRun = false;
const terminalObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting && !terminalHasRun) {
      terminalHasRun = true;
      runTerminal();
    }
  });
}, { threshold: 0.4 });
terminalObserver.observe(terminal);


/*JS FEATURE 4 — SCROLL ANIMATIONS*/
const revealElements = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });
revealElements.forEach(el => revealObserver.observe(el));


/* JS FEATURE 5 — ANIMATED SKILL BARS */
const skillBars = document.querySelectorAll('.bar');
const barsObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const bar = entry.target;
      const level = bar.dataset.level;
      const fill = bar.querySelector('.bar__fill');
      fill.style.width = level + '%';
      barsObserver.unobserve(bar);
    }
  });
}, { threshold: 0.4 });
skillBars.forEach(bar => barsObserver.observe(bar));


/* JS FEATURE 6 — PROJECT FILTERING*/
const filterButtons = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    const filter = btn.dataset.filter;

    filterButtons.forEach(b => b.classList.remove('is-active'));
    btn.classList.add('is-active');

    projectCards.forEach(card => {
      const matches = filter === 'all' || card.dataset.category === filter;
      card.classList.toggle('is-hidden', !matches);
    });
  });
});


/*  JS FEATURE 7 — SCROLL-TO-TOP BUTTON */
const backToTop = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
  backToTop.classList.toggle('is-visible', window.scrollY > 500);
});

backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});


/* JS FEATURE 8 — CONTACT FORM VALIDATION*/
const contactForm = document.getElementById('contactForm');
const contactStatus = document.getElementById('contactStatus');

function showError(inputEl, errorEl, message) {
  inputEl.classList.add('is-invalid');
  errorEl.textContent = message;
}

function clearError(inputEl, errorEl) {
  inputEl.classList.remove('is-invalid');
  errorEl.textContent = '';
}

contactForm.addEventListener('submit', e => {
  e.preventDefault();

  const nameInput = document.getElementById('name');
  const emailInput = document.getElementById('email');
  const messageInput = document.getElementById('message');

  const nameError = document.getElementById('nameError');
  const emailError = document.getElementById('emailError');
  const messageError = document.getElementById('messageError');

  let isValid = true;
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  // Name check
  if (nameInput.value.trim().length < 2) {
    showError(nameInput, nameError, 'Please enter your full name.');
    isValid = false;
  } else {
    clearError(nameInput, nameError);
  }

  // Email check
  if (!emailPattern.test(emailInput.value.trim())) {
    showError(emailInput, emailError, 'Please enter a valid email address.');
    isValid = false;
  } else {
    clearError(emailInput, emailError);
  }

  // Message check
  if (messageInput.value.trim().length < 10) {
    showError(messageInput, messageError, 'Message should be at least 10 characters.');
    isValid = false;
  } else {
    clearError(messageInput, messageError);
  }

  if (!isValid) {
    contactStatus.textContent = '';
    return;
  }

  
  contactStatus.style.color = '';
  contactStatus.textContent = `Thank you, ${nameInput.value.trim().split(' ')[0]}. Your message has been received.`;
  contactForm.reset();
});


/* FOOTER YEAR */
document.getElementById('currentYear').textContent = new Date().getFullYear();
