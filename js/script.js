document.addEventListener('DOMContentLoaded', () => {
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  const navLinks = document.querySelectorAll('.nav-list a');

  navLinks.forEach((link) => {
    const href = link.getAttribute('href');
    if (href === currentPage) {
      link.classList.add('active');
    }
  });

  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    const fields = {
      firstName: {
        input: document.getElementById('firstName'),
        error: document.getElementById('firstNameError'),
        validator: (value) => value.trim().length >= 2,
        message: 'Le prénom doit contenir au moins 2 caractères.'
      },
      lastName: {
        input: document.getElementById('lastName'),
        error: document.getElementById('lastNameError'),
        validator: (value) => value.trim().length >= 2,
        message: 'Le nom doit contenir au moins 2 caractères.'
      },
      email: {
        input: document.getElementById('email'),
        error: document.getElementById('emailError'),
        validator: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim()),
        message: 'Veuillez saisir une adresse email valide.'
      },
      subject: {
        input: document.getElementById('subject'),
        error: document.getElementById('subjectError'),
        validator: (value) => value.trim().length > 0,
        message: 'Veuillez choisir un objet.'
      },
      message: {
        input: document.getElementById('message'),
        error: document.getElementById('messageError'),
        validator: (value) => value.trim().length >= 20,
        message: 'Le message doit contenir au moins 20 caractères.'
      }
    };

    const successMessage = document.getElementById('formSuccess');

    Object.values(fields).forEach(({ input, error, message }) => {
      input.addEventListener('input', () => {
        if (!input.value.trim()) {
          error.textContent = 'Ce champ est obligatoire.';
          return;
        }

        if (!message) {
          error.textContent = '';
          return;
        }

        if (input.id === 'email') {
          error.textContent = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value.trim()) ? '' : 'Veuillez saisir une adresse email valide.';
          return;
        }

        if (input.id === 'message') {
          error.textContent = input.value.trim().length >= 20 ? '' : 'Le message doit contenir au moins 20 caractères.';
          return;
        }

        error.textContent = input.value.trim().length >= 2 ? '' : 'Ce champ est obligatoire.';
      });
    });

    contactForm.addEventListener('submit', (event) => {
      event.preventDefault();
      let isValid = true;

      Object.entries(fields).forEach(([key, config]) => {
        const value = config.input.value;
        const passes = config.validator(value);

        if (!passes) {
          config.error.textContent = config.message;
          isValid = false;
        } else {
          config.error.textContent = '';
        }
      });

      if (isValid) {
        successMessage.classList.add('visible');
        contactForm.reset();
      } else {
        successMessage.classList.remove('visible');
      }
    });
  }

  const accordionItems = document.querySelectorAll('.accordion-item');
  if (accordionItems.length) {
    accordionItems.forEach((item) => {
      const button = item.querySelector('.accordion-button');
      const content = item.querySelector('.accordion-content');

      button.addEventListener('click', () => {
        const isOpen = item.classList.contains('open');

        accordionItems.forEach((otherItem) => {
          otherItem.classList.remove('open');
          const otherContent = otherItem.querySelector('.accordion-content');
          if (otherContent) {
            otherContent.style.maxHeight = null;
          }
        });

        if (!isOpen) {
          item.classList.add('open');
          content.style.maxHeight = content.scrollHeight + 'px';
        }
      });
    });
  }

  const backToTopButton = document.querySelector('.back-to-top');
  if (backToTopButton) {
    const toggleButton = () => {
      if (window.scrollY > 420) {
        backToTopButton.classList.add('visible');
      } else {
        backToTopButton.classList.remove('visible');
      }
    };

    window.addEventListener('scroll', toggleButton);
    toggleButton();

    backToTopButton.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
});
