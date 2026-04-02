function toggle(h) {
  h.closest('.week-block').classList.toggle('open');
}
const sections = document.querySelectorAll('.phase-block');
const navItems = document.querySelectorAll('.pnav-item');
sections.forEach(s => new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      navItems.forEach(n => n.classList.remove('active'));
      const a = document.querySelector(`.pnav-item[href="#${e.target.id}"]`);
      if (a) a.classList.add('active');
    }
  });
}, { rootMargin: '-20% 0px -70% 0px' }).observe(s));
document.querySelectorAll('.phase-block').forEach(p => {
  const f = p.querySelector('.week-block');
  if (f) f.classList.add('open');
});
