(() => {
  "use strict";
  const lang = document.documentElement.lang;
  const locale = {
    uk: {shylo: "Станіслав Шило", mashuka: "Машука (Машонка)", empty: "Статей не знайдено.", prompt: "Введіть назву статті.", shyloUrl: "index.html", mashukaUrl: "mashuka.html"},
    de: {shylo: "Stanislaw Shylo", mashuka: "Maschuka (Maschonka)", empty: "Keine Artikel gefunden.", prompt: "Artikelnamen eingeben.", shyloUrl: "de.html", mashukaUrl: "mashuka-de.html"},
    en: {shylo: "Stanislav Shylo", mashuka: "Mashuka (Mashonka)", empty: "No articles found.", prompt: "Enter an article name.", shyloUrl: "en.html", mashukaUrl: "mashuka-en.html"}
  }[lang];
  if (!locale) return;
  const search = document.querySelector(".search-box");
  const input = search?.querySelector('input[type="search"]');
  const button = search?.querySelector("button");
  if (!input || !button) return;
  const normalize = text => text.normalize("NFKD").replace(/\p{M}/gu, "").toLocaleLowerCase().trim();
  const articles = [
    {title: locale.shylo, href: locale.shyloUrl, names: "Станіслав Шило Станислав Шило Stanislav Stanislaw Shylo Shilo"},
    {title: locale.mashuka, href: locale.mashukaUrl, names: "Машука Машонка Mashuka Mashonka Maschuka Maschonka"}
  ];
  const results = document.createElement("div");
  results.className = "wiki-toolbar";
  results.setAttribute("aria-live", "polite");
  results.hidden = true;
  search.closest("header").after(results);
  function runSearch() {
    const query = normalize(input.value);
    const matches = query ? articles.filter(a => query.split(/\s+/).every(word => normalize(a.title + " " + a.names).includes(word))) : [];
    results.replaceChildren();
    results.hidden = false;
    if (matches.length === 1) {
      window.location.assign(matches[0].href);
      return;
    }
    if (!matches.length) {
      results.textContent = query ? locale.empty : locale.prompt;
      return;
    }
    for (const article of matches) {
      const item = document.createElement("a");
      item.href = article.href;
      item.textContent = article.title;
      results.append(item, document.createTextNode(" "));
    }
  }
  button.addEventListener("click", runSearch);
  input.addEventListener("keydown", event => {
    if (event.key === "Enter") {
      event.preventDefault();
      runSearch();
    }
  });
  input.addEventListener("input", () => { results.hidden = true; });
})();
