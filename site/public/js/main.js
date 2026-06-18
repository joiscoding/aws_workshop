document.addEventListener('DOMContentLoaded', () => {
  const header = document.querySelector('[data-sticky]');
  if (!header) return;

  const onScroll = () => {
    header.classList.toggle('is-scrolled', window.scrollY > 8);
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  document.querySelectorAll('pre.code-block').forEach((block) => {
    const wrap = document.createElement('div');
    wrap.className = 'code-block-container';
    block.parentNode.insertBefore(wrap, block);
    wrap.appendChild(block);

    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'copy-button';
    button.textContent = 'Copy';
    button.setAttribute('aria-label', 'Copy code to clipboard');

    button.addEventListener('click', async () => {
      const code = block.querySelector('code');
      if (!code) return;

      try {
        await navigator.clipboard.writeText(code.textContent);
        button.textContent = 'Copied';
        setTimeout(() => {
          button.textContent = 'Copy';
        }, 2000);
      } catch {
        button.textContent = 'Failed';
      }
    });

    wrap.appendChild(button);
  });
});
