const guideView = $("guide-view");
let guideData;
let readingSection;

function guideLink(label, section) {
  const link = element("a", label);
  link.href = "#study/" + section;
  link.addEventListener("click", (event) => {
    if (busy && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) event.preventDefault();
  });
  return link;
}

function readingState(id) {
  return guideData.sections[id] || {};
}

function renderGuideLinks(page, section) {
  const nav = $("guide-nav");
  const outline = $("guide-outline");
  const links = guideData.pages.map((item) => {
    const done = item.sections.filter(({ id }) => readingState(id).completed).length;
    const label = item.title + (item.sections[0].lesson ? " · " + done + "/" + item.sections.length : "");
    const link = guideLink(label, item.sections[0].id);
    if (item.id === page.id) link.setAttribute("aria-current", "page");
    return link;
  });
  nav.replaceChildren(...links);
  outline.replaceChildren(...page.sections.map((item) => {
    const link = guideLink(item.title, item.id);
    if (item.id === section.id) link.setAttribute("aria-current", "location");
    return link;
  }));
  const shortcuts = $("guide-resume");
  const bookmarks = guideData.pages.flatMap((item) => item.sections)
    .filter(({ id }) => readingState(id).bookmarked);
  shortcuts.replaceChildren();
  if (guideData.recent) shortcuts.append(guideLink("Continue reading", guideData.recent));
  if (bookmarks.length) {
    shortcuts.append(element("h3", "Bookmarks"), ...bookmarks.map((item) => guideLink(item.title, item.id)));
  }
}

function guideInline(node, line) {
  const tokens = line.split(/(\*\*[^*]+\*\*|\x60[^\x60]+\x60|\[[^\]]+\]\((?:https:\/\/[^\s)]+|\/lesson\/\d{2})\))/g);
  for (const token of tokens) {
    const reference = token.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (reference) {
      const link = element("a", reference[1]);
      link.href = reference[2];
      node.append(link);
    } else if (token.startsWith("**") && token.endsWith("**")) {
      node.append(element("strong", token.slice(2, -2)));
    } else if (token.startsWith("\x60") && token.endsWith("\x60")) {
      node.append(element("code", token.slice(1, -1)));
    } else {
      node.append(token);
    }
  }
}

function guideTable(block) {
  const table = element("table");
  const head = table.createTHead();
  const body = table.createTBody();
  const [headers, , ...rows] = block.split("\n");
  const cells = (line) => line.trim().slice(1, -1).split("|").map((cell) => cell.trim());
  const header = head.insertRow();
  for (const value of cells(headers)) {
    const th = element("th");
    th.scope = "col";
    guideInline(th, value);
    header.append(th);
  }
  for (const line of rows) {
    const row = body.insertRow();
    for (const value of cells(line)) guideInline(row.insertCell(), value);
  }
  return table;
}

function guideBody(text) {
  return text.split(/\n\n+/).map((block) => {
    if (block.startsWith("\x60\x60\x60")) {
      const pre = element("pre");
      pre.append(element("code", block.split("\n").slice(1, -1).join("\n")));
      return pre;
    }
    if (block.startsWith("|")) return guideTable(block);
    const paragraph = element("p");
    if (block.startsWith("**Recall:**")) paragraph.className = "guide-recall";
    guideInline(paragraph, block.replaceAll("\n", " "));
    return paragraph;
  });
}

function renderReadingControls(section) {
  for (const [key, yes, no] of [
    ["completed", "Completed", "Mark complete"],
    ["bookmarked", "Bookmarked", "Bookmark"],
  ]) {
    const control = $("guide-" + key);
    const active = Boolean(readingState(section.id)[key]);
    control.textContent = active ? yes : no;
    control.setAttribute("aria-pressed", String(active));
    control.setAttribute("aria-label", active ? "Undo " + (key === "completed" ? "completion" : "bookmark") : no);
  }
}

function renderGuide(page, section) {
  readingSection = section;
  $("guide-page-title").textContent = page.title;
  $("guide-title").textContent = section.title;
  $("guide-body").replaceChildren(...guideBody(section.body));
  $("guide-lesson-links").hidden = !section.lesson;
  if (section.lesson) $("guide-source").href = "/lesson/" + section.lesson;
  $("guide-official").href = guideData.source;
  renderGuideLinks(page, section);
  renderReadingControls(section);
  const sections = guideData.pages.flatMap((item) => item.sections);
  const index = sections.indexOf(section);
  $("guide-pager").replaceChildren(...[
    [sections[index - 1], "Previous"],
    [sections[index + 1], "Next"],
  ].filter(([item]) => item).map(([item, label]) => guideLink(label + " · " + item.title, item.id)));
}

async function showGuide(id, focus = true) {
  if (!guideData) guideData = await api("guide");
  const page = guideData.pages.find((item) => item.sections.some((section) => section.id === id)) || guideData.pages[0];
  const section = page.sections.find((item) => item.id === id) || page.sections[0];
  if (page.id !== "start") Object.assign(guideData, await api("guide", { section: section.id, action: "visit" }));
  if (session && !$("workspace").hidden) sessionStorage.setItem("ai103-study-return", session.id);
  $("lobby").hidden = true;
  $("workspace").hidden = true;
  document.body.classList.remove("compact-view");
  for (const name of tabs) $(name + "-tab").removeAttribute("aria-current");
  $("study-tab").setAttribute("aria-current", "page");
  guideView.hidden = false;
  renderGuide(page, section);
  if (focus) {
    $("guide-title").focus();
    window.scrollTo(0, 0);
  }
}

async function returnFromGuide(lesson) {
  await refresh();
  const id = sessionStorage.getItem("ai103-study-return");
  if (id && !lesson) {
    await showSession(await api("session/" + id), true);
    $("practice-tab").setAttribute("aria-current", "page");
  } else {
    session = null;
    tab = "practice";
    history.replaceState(null, "", window.location.pathname);
    renderLobby();
    if (lesson) {
      $("skill").value = "lesson:" + lesson;
      $("skill").focus();
    }
  }
  sessionStorage.removeItem("ai103-study-return");
  guideView.hidden = true;
  $("study-tab").removeAttribute("aria-current");
}

$("study-tab").addEventListener("click", () => {
  if (guideView.hidden && !busy) location.hash = "study/study-sequence";
});
document.querySelector(".guide-skip").addEventListener("click", (event) => {
  event.preventDefault();
  $("guide-title").focus();
});
if (matchMedia("(max-width: 640px)").matches) $("guide-menu").open = false;
window.addEventListener("hashchange", () => {
  const id = location.hash.match(/^#study\/([a-z0-9-]+)$/)?.[1];
  if (id) run(() => showGuide(id));
  else if (!guideView.hidden) run(() => returnFromGuide());
});
$("guide-practice").addEventListener("click", () => run(() => returnFromGuide(readingSection.lesson)));
for (const action of ["completed", "bookmarked"]) {
  $("guide-" + action).addEventListener("click", () => run(async () => {
    const section = readingSection;
    Object.assign(guideData, await api("guide", {
      section: section.id, action, value: !readingState(section.id)[action],
    }));
    renderReadingControls(section);
    renderGuideLinks(guideData.pages.find((page) => page.sections.includes(section)), section);
  }));
}

$("guide-search").addEventListener("input", (event) => {
  const input = event.target.value.trim().toLowerCase();
  const results = $("guide-results");
  results.replaceChildren();
  results.hidden = !input;
  if (!input) return;
  const terms = input.split(/\s+/);
  for (const page of guideData.pages) {
    for (const section of page.sections) {
      const haystack = [page.title, section.title, section.body, section.lesson].join(" ").toLowerCase();
      if (terms.every((term) => haystack.includes(term))) results.append(guideLink(section.title, section.id));
    }
  }
  const count = results.childElementCount;
  results.prepend(element("p", count ? count + (count === 1 ? " result" : " results") : "No matching sections."));
});
