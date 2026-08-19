
const links = [...document.querySelectorAll('.rail-nav a')];
const sections = [...document.querySelectorAll('section[id]')];

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + entry.target.id));
    }
  });
}, {rootMargin: '-40% 0px -45% 0px', threshold: 0});

sections.forEach(section => observer.observe(section));

document.querySelectorAll('.copy-btn').forEach(btn => {
  btn.addEventListener('click', async () => {
    const target = document.getElementById(btn.dataset.copy);
    try {
      await navigator.clipboard.writeText(target.innerText);
      const prev = btn.textContent;
      btn.textContent = '已複製';
      btn.classList.add('copied');
      setTimeout(() => {
        btn.textContent = prev;
        btn.classList.remove('copied');
      }, 1300);
    } catch (e) {
      btn.textContent = '請手動複製';
    }
  });
});

const topBtn = document.querySelector('.fab');
window.addEventListener('scroll', () => {
  topBtn.classList.toggle('show', window.scrollY > 600);
});
topBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
