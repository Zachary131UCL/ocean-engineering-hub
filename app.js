(() => {
  const grid = document.getElementById("applicationGrid");
  const authors = window.HUB_AUTHORS || {};
  const applications = window.HUB_APPLICATIONS || [];
  const collator = new Intl.Collator("en", { sensitivity: "base" });
  function authorName(item) {
    return (item.authors || []).map(id => authors[id]?.displayName || "").join(", ");
  }
  function authorRow(item) {
    const row = document.createElement("div");
    row.className = "card-authors";
    for (const id of item.authors || []) {
      const author = authors[id];
      if (!author) continue;
      const person = document.createElement("span");
      person.className = "author-person";
      person.title = author.name;
      const avatar = document.createElement("span");
      avatar.className = "author-avatar";
      avatar.setAttribute("aria-hidden", "true");
      avatar.textContent = author.displayName.split(/\s+/).filter(Boolean).slice(0, 2).map(part => part[0]).join("");
      if (author.avatar) {
        const photo = document.createElement("img");
        photo.src = author.avatar;
        photo.alt = "";
        photo.width = 38;
        photo.height = 38;
        photo.loading = "lazy";
        photo.addEventListener("error", () => photo.remove(), { once: true });
        avatar.append(photo);
      }
      const identity = document.createElement("span");
      identity.className = "author-identity";
      const label = document.createElement("span");
      label.className = "author-label";
      label.textContent = (item.authors || []).length > 1 ? "CO-AUTHOR" : "AUTHOR";
      const name = document.createElement("span");
      name.className = "author-name";
      name.textContent = author.displayName;
      identity.append(label, name);
      person.append(avatar, identity);
      row.append(person);
    }
    return row;
  }
  function createCard(item) {
    let destination = null;
    if (item.status === "published" && item.url) {
      try {
        const parsed = new URL(item.url);
        if (parsed.protocol === "https:") destination = parsed;
      } catch {}
    }
    const card = document.createElement(destination ? "a" : "article");
    card.className = "application-card" + (destination ? "" : " upcoming-card");
    card.dataset.author = authorName(item);
    card.dataset.status = destination ? "published" : "upcoming";
    if (destination) {
      card.href = destination.href;
      card.target = "_blank";
      card.rel = "noopener noreferrer";
      card.setAttribute("aria-label", item.title + " — opens in a new tab");
    } else {
      card.setAttribute("aria-label", authorName(item) + " — application coming soon");
    }
    const media = document.createElement("div");
    media.className = "card-media";
    if (item.image) {
      const image = document.createElement("img");
      image.src = item.image;
      image.alt = item.imageAlt || item.title;
      image.loading = "lazy";
      image.width = 1600;
      image.height = 900;
      image.style.objectFit = item.imageFit === "contain" ? "contain" : "cover";
      media.append(image);
    } else {
      media.classList.add("placeholder-media");
      const label = document.createElement("span");
      label.textContent = "Image to follow";
      media.append(label);
    }
    const body = document.createElement("div");
    body.className = "card-body";
    for (const [tag, className, value] of [
      ["span", "category", item.category],
      ["h3", "card-title", item.title],
      ["p", "card-summary", item.summary]
    ]) {
      const element = document.createElement(tag);
      element.className = className;
      element.textContent = value;
      body.append(element);
    }
    body.append(authorRow(item));
    const action = document.createElement("span");
    action.className = "card-action";
    action.textContent = destination ? "Explore module" : "Coming soon";
    body.append(action);
    card.append(media, body);
    return card;
  }
  function renderApplications(order = "featured") {
    const sorted = [...applications];
    if (order === "name-asc" || order === "name-desc") {
      const direction = order === "name-desc" ? -1 : 1;
      sorted.sort((a, b) => direction * collator.compare(authorName(a), authorName(b)));
    }
    grid.replaceChildren(...sorted.map(createCard));
  }
  renderApplications();
  const published = applications.filter(item => item.status === "published").length;
  document.getElementById("applicationCount").textContent =
    published + (published === 1 ? " application" : " applications") + " · " +
    (applications.length - published) + " upcoming";
  document.getElementById("sortBy").addEventListener("change", event => renderApplications(event.target.value));
  const toggle = document.getElementById("motionToggle");
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  function setPaused(paused) {
    document.body.classList.toggle("motion-paused", paused);
    toggle.textContent = paused ? "Play background" : "Pause background";
    toggle.setAttribute("aria-pressed", String(paused));
  }
  setPaused(reducedMotion.matches);
  reducedMotion.addEventListener("change", event => setPaused(event.matches));
  toggle.addEventListener("click", () => setPaused(!document.body.classList.contains("motion-paused")));
})();
