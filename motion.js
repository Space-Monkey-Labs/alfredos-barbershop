// Keep content visible by default, including in browsers without animation support.
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
if (!reducedMotion.matches && 'IntersectionObserver' in window && Element.prototype.animate) {
  const reveal = new IntersectionObserver(entries => {
    for (const {target, isIntersecting} of entries) {
      if (!isIntersecting) continue;
      reveal.unobserve(target);
      if (reducedMotion.matches || target.matches(':focus-within')) continue;
      const stagger = target.matches('.photos button, figure')
        ? Array.from(target.parentElement.children).indexOf(target) * 85 : 0;
      target.animate([
        {opacity: 0, transform: 'translateY(22px)'},
        {opacity: 1, transform: 'translateY(0)'}
      ], {duration: 540, easing: 'cubic-bezier(.2,.75,.25,1)', delay: stagger, fill: 'backwards'});
    }
  }, {rootMargin:'0px 0px 40px'});
  document.querySelectorAll('.split > *, .block > h2, .photos button, figure').forEach(el => reveal.observe(el));
}
