const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Only start animations on entry. Unobserved elements are always visible.
let observer;
export function revealOnce(node) {
  if (!node || reduced() || !window.IntersectionObserver) return;
  observer ??= new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      observer.unobserve(entry.target);
      entry.target.classList.add('in-view');
    }
  }, { rootMargin: '0px 0px 28px' });
  observer.observe(node);
  return () => observer.unobserve(node);
}

const frames = new WeakMap();
function resetTilt({ currentTarget: node }) {
  cancelAnimationFrame(frames.get(node));
  node.style.removeProperty('--tilt-x');
  node.style.removeProperty('--tilt-y');
  node.style.removeProperty('--light-x');
}

export const tilt = {
  onPointerMove({ pointerType, currentTarget: node, clientX, clientY }) {
    if (pointerType !== 'mouse' || reduced() || !matchMedia('(hover:hover) and (pointer:fine)').matches) return;
    cancelAnimationFrame(frames.get(node));
    frames.set(node, requestAnimationFrame(() => {
      const rect = node.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const x = (clientX - rect.left) / rect.width - .5;
      const y = (clientY - rect.top) / rect.height - .5;
      node.style.setProperty('--tilt-x', `${-y * 8}deg`);
      node.style.setProperty('--tilt-y', `${x * 10}deg`);
      node.style.setProperty('--light-x', `${x * 20}px`);
    }));
  },
  onPointerLeave: resetTilt,
  onPointerCancel: resetTilt,
};

export function flyToCart(button) {
  if (reduced() || !button.animate || !matchMedia('(pointer:fine)').matches) return;
  const cover = button.closest('.book-card')?.querySelector('.edition img.is-loaded');
  const cart = document.querySelector('[data-cart]');
  if (!cover || !cart) return;
  const from = cover.getBoundingClientRect();
  const to = cart.getBoundingClientRect();
  const thumbnail = cover.cloneNode();
  thumbnail.loading = 'eager';
  thumbnail.className = 'cart-flight';
  thumbnail.style.left = `${from.left + from.width / 2}px`;
  thumbnail.style.top = `${from.top + from.height / 2}px`;
  document.body.append(thumbnail);
  const x = to.left + to.width / 2 - from.left - from.width / 2;
  const y = to.top + to.height / 2 - from.top - from.height / 2;
  const flight = thumbnail.animate([
    { transform: 'translate(-50%, -50%)', opacity: 0 },
    { transform: `translate(${x * .25}px, ${y * .4 - 45}px) rotate(-9deg)`, opacity: .95, offset: .35 },
    { transform: `translate(${x - 22}px, ${y - 32}px) scale(.15)`, opacity: 0 },
  ], { duration: 510, easing: 'ease-in-out' });
  flight.onfinish = flight.oncancel = () => thumbnail.remove();
}
