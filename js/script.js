// Sticky Navbar
let header = document.querySelector('header');
let menu = document.querySelector('#menu-icon');
let navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    header.classList.toggle('shadow', window.scrollY > 0);
});

menu.onclick = () => {
    navbar.classList.toggle('active');
}
window.onscroll = () => {
    navbar.classList.remove('active');
}

window.addEventListener('DOMContentLoaded', () => {
  const typingText = document.querySelector('.typing');
  if (!typingText) return;

  const skills = [
    'Digital Marketing and Content Creation',
    'Computer Science Graduate',
    'Front-End Developer',
    'UI/UX Designer',
    'ICT Tutor',
  ];

  let index = 0;
  let charIndex = 0;
  let isDeleting = false;

  function type() {
    const skill = skills[index];

    charIndex += isDeleting ? -1 : 1;
    typingText.textContent = skill.slice(0, charIndex);

    if (!isDeleting && charIndex === skill.length) {
      isDeleting = true;
      setTimeout(type, 1600);
      return;
    }

    if (isDeleting && charIndex === 0) {
      isDeleting = false;
      index = (index + 1) % skills.length;
      setTimeout(type, 300);
      return;
    }

    setTimeout(type, isDeleting ? 45 : 85);
  }

  type();
});
