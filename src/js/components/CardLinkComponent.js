// YouTube refuses `/embed/` urls opened as a page (error 153): they only work
// in an iframe, so the href points to the watch page instead.
const youTubeWatchUrl = embedUrl =>
  `https://www.youtube.com/watch?v=${new URL(embedUrl).pathname.split('/').pop()}`;

// Wraps content in a link, a placeholder (link: null), or nothing (inline player).
const CardLinkComponent = (item, inner) =>
  item.player
    ? inner
    : item.link
      ? `<a class="card__link" href="${item.isOnYouTube ? youTubeWatchUrl(item.link) : item.link}" target="_blank" rel="noopener noreferrer"
           data-title="${item.title}" ${item.fallbackLinks?.length ? `data-fallbacks="${item.fallbackLinks.join(' ')}"` : ''} ${item.isOnYouTube ? `data-modal="${item.link}"` : ''}>${inner}<span class="sr-only"> ${ui.newTab}</span></a>`
      : `<div class="card__link is-placeholder" aria-disabled="true">${inner}</div>`;
