// Sections flagged `pairsWithPrevious` share a wrapper with the one before.
const groupPairs = list =>
  list.reduce((groups, a) => {
    if (a.pairsWithPrevious && groups.length) groups.at(-1).push(a);
    else groups.push([a]);
    return groups;
  }, []);

const ProjectsComponent = (intro, list) => `
  <section class="projects" data-scroll-anchor>
    <div class="projects__head">
      <div>
        <p class="eyebrow"><span class="eyebrow__dash" aria-hidden="true"></span>${intro.eyebrow}</p>
        <h2 class="heading">${intro.title} <span class="accent">${intro.accent}</span></h2>
      </div>
      <span class="stripes" aria-hidden="true"></span>
    </div>
    ${groupPairs(list)
      .map(group => {
        const html = group.map(AccordionComponent).join('');
        return group.length > 1 ? `<div class="pair">${html}</div>` : html;
      })
      .join('')}
  </section>`;
