document.addEventListener('DOMContentLoaded', () => {
  // Controle do Menu Mobile
  const menuToggle = document.getElementById('menuToggle');
  const mainNav = document.getElementById('mainNav');
  const navLinks = document.querySelectorAll('.nav-link');

  if (menuToggle && mainNav) {
    menuToggle.addEventListener('click', () => {
      const isOpen = mainNav.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', isOpen);
    });
  }

  // Fechar menu mobile e atualizar link ativo ao clicar
  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      if (mainNav) {
        mainNav.classList.remove('open');
      }
      if (menuToggle) {
        menuToggle.setAttribute('aria-expanded', 'false');
      }
      navLinks.forEach((item) => item.classList.remove('active'));
      link.classList.add('active');
    });
  });

  // Destacar link ativo no menu conforme a rolagem da página
  const sections = document.querySelectorAll('header[id], section[id], footer[id]');

  window.addEventListener('scroll', () => {
    let currentSectionId = 'inicio';

    sections.forEach((section) => {
      const sectionTop = section.offsetTop - 160;
      if (window.scrollY >= sectionTop) {
        currentSectionId = section.getAttribute('id');
      }
    });

    navLinks.forEach((link) => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentSectionId}`) {
        link.classList.add('active');
      }
    });
  });
});