// spotlight link to a published app: icon + pitch + call-to-action button
const DemoComponent = d => `
  <a class="demo" href="${d.link}" target="_blank" rel="noopener noreferrer">
    <img class="demo__icon" src="${d.img}" alt="" />
    <span class="demo__text">
      <span class="demo__badge"><span class="demo__dot" aria-hidden="true"></span>${d.badge}</span>
      <span class="demo__title">${d.title} <span class="accent">${d.accent}</span></span>
      <span class="demo__desc">${d.description}</span>
    </span>
    <span class="demo__btn">${d.button}<i class="fa-solid fa-arrow-right" aria-hidden="true"></i></span>
    <span class="sr-only"> ${ui.newTab}</span>
  </a>`;
