/* BLOOK Living V7. One visibility controller for the foreground and glass layers.
   The background changes independently of scroll position. */
(() => {
  function mount() {
    const root = document.documentElement;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const connection = navigator.connection;
    const ambient = document.querySelectorAll(
      'main#top > section, #inside, .lab-body, body[data-page], .hero-mini, .page, footer'
    );
    const visible = new Set();
    let disabled = false;
    function update(element) {
      const shown = visible.has(element);
      const covered = document.querySelector('dialog[open]') && !element.closest('dialog[open]');
      const run = shown && !disabled && !document.hidden && !covered;
      if (run) element.classList.add('light-ready');
      element.classList.toggle('light-playing', !!run);
    }
    function refresh() {
      disabled = motion.matches || !!connection?.saveData;
      root.classList.toggle('light-still', disabled);
      root.classList.toggle('light-hidden', document.hidden);
      ambient.forEach(update);
    }
    const io = 'IntersectionObserver' in window ? new IntersectionObserver(entries => {
      for (const {target, isIntersecting} of entries) {
        if (isIntersecting) visible.add(target);
        else visible.delete(target);
        update(target);
      }
    }) : null;
    ambient.forEach(el => {
      if (io) io.observe(el);
      else visible.add(el);
    });
    const dialogs = new MutationObserver(refresh);
    document.querySelectorAll('dialog').forEach(d => dialogs.observe(d, {attributes:true,attributeFilter:['open']}));
    document.addEventListener('visibilitychange',refresh);
    window.addEventListener('pageshow',refresh);
    motion.addEventListener?.('change',refresh);
    connection?.addEventListener?.('change',refresh);
    refresh();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded',mount,{once:true});
  else mount();
})();
