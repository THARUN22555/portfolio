document.addEventListener('DOMContentLoaded', () => {
  const skillItems = document.querySelectorAll('.skill-list li');
  skillItems.forEach((item, i) => {
    item.style.opacity = '0';
    item.style.transform = 'translateY(20px)';
    setTimeout(() => {
      item.style.transition = 'all 0.5s ease';
      item.style.opacity = '1';
      item.style.transform = 'translateY(0)';
    }, 100 * i);
  });
});
