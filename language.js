(() => {
  const key = 'pasteray.language';
  const current = document.documentElement.lang;
  const url = new URL(location.href);
  const override = url.searchParams.get('lang');
  const valid = value => value === 'de' || value === 'en';
  let saved;
  try {
    saved = localStorage.getItem(key);
  } catch { /* Storage may be disabled. */ }

  const preferred = valid(saved) ? saved :
    /^de(-|$)/i.test(navigator.language) ? 'de' : 'en';
  const language = valid(override) ? override : preferred;
  if (language !== current) {
    const alternate = document.querySelector('link[rel="alternate"][hreflang="' + language + '"]');
    if (alternate) {
      const target = new URL(alternate.href);
      target.search = url.search;
      target.hash = url.hash;
      location.replace(target.href);
      return;
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    for (const link of document.querySelectorAll('a[href]')) {
      const target = new URL(link.href);
      if (target.origin !== url.origin || link.getAttribute('href').startsWith('#')) continue;
      if (valid(link.hreflang)) {
        target.search = url.search;
        target.hash = url.hash;
        target.searchParams.set('lang', link.hreflang);
        link.href = target.href;
        link.addEventListener('click', event => {
          if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
          try {
            localStorage.setItem(key, link.hreflang);
            target.searchParams.delete('lang');
            link.href = target.href;
          } catch { /* Keep the language in the URL instead. */ }
        });
      } else if (valid(override)) {
        target.searchParams.set('lang', language);
        link.href = target.href;
      }
    }
  });
})();
