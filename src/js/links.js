/*
 * External links with progressive fallbacks.
 * Data: `link` is a string or an array of strings (first = default).
 * normalizeLink: `link` -> first url (or null), `fallbackLinks` -> the rest.
 * initLinkFallbacks: the HTML ships with the default href; in the background
 * each multi-link anchor is probed in order and its href moves to the first
 * reachable url (the last one is kept as is: nothing left to try).
 * Note: it detects unreachable hosts (DNS/network/timeout), not a parking
 * page served with HTTP 200 by an expired domain: then reorder the array.
 */
const normalizeLink = item => {
  const [link = null, ...fallbackLinks] = [].concat(item.link ?? []);
  return { ...item, link, fallbackLinks };
};

const isReachable = url =>
  fetch(url, {
    mode: 'no-cors',
    cache: 'no-store',
    signal: AbortSignal.timeout(4000),
  }).then(
    () => true,
    () => false
  );

const initLinkFallbacks = () =>
  document.querySelectorAll('a[data-fallbacks]').forEach(async a => {
    const urls = [a.getAttribute('href'), ...a.dataset.fallbacks.split(' ')];
    for (const url of urls.slice(0, -1)) {
      if (await isReachable(url)) return a.setAttribute('href', url);
    }
    a.setAttribute('href', urls.at(-1));
  });
