const dialog = document.querySelector("#search");
const field = dialog.querySelector("input");
const results = [...dialog.querySelectorAll(".results a")];
function filterResults() {
  const query = field.value.toLocaleLowerCase().trim();
  for (const row of results) {
    row.hidden = !(row.textContent + row.dataset.words).toLocaleLowerCase().includes(query);
  }
  dialog.querySelector("p").hidden = results.some(row => !row.hidden);
}
function openSearch() {
  field.value = "";
  filterResults();
  dialog.showModal();
  field.focus();
}
document.querySelector("[data-search]").addEventListener("click", openSearch);
field.addEventListener("input", filterResults);
field.addEventListener("keydown", event => {
  if (event.key === "Enter" && !event.isComposing) {
    event.preventDefault();
    results.find(r => !r.hidden)?.click();
  }
});
document.addEventListener("keydown", event => {
  if (event.key === "/" && !dialog.open && !event.metaKey && !event.ctrlKey && !event.altKey) {
    event.preventDefault();
    openSearch();
  }
});
dialog.addEventListener("click", e => {
  if (e.target === dialog) dialog.close();
});

const statusText = document.getElementById("status");
for (const swatch of document.querySelectorAll("[data-color]")) {
  swatch.addEventListener("click", async () => {
    const color = swatch.dataset.color;
    try {
      await navigator.clipboard.writeText(color);
      statusText.textContent = "已复制 " + color;
    } catch {
      statusText.textContent = "请手动复制 " + color;
      const range = document.createRange();
      range.selectNodeContents(swatch);
      const selected = window.getSelection();
      selected.removeAllRanges();
      selected.addRange(range);
    }
  });
}

const clock = document.getElementById("clock");
if (clock) {
  const start = document.getElementById("start");
  const reset = document.getElementById("reset");
  const duration = 15 * 60 * 1000;
  let left = duration, end = 0, interval;
  function draw() {
    const seconds = Math.ceil(left / 1000);
    clock.textContent = [Math.floor(seconds / 60), seconds % 60].map(n => String(n).padStart(2, "0")).join(":");
  }
  function stop(label) {
    clearInterval(interval);
    interval = null;
    start.textContent = label;
  }
  function tick() {
    left = Math.max(0, end - Date.now());
    draw();
    if (left === 0) {
      stop("再来一次");
      statusText.textContent = "一刻钟到了，歇一会儿吧。";
    }
  }
  start.addEventListener("click", () => {
    if (interval) {
      tick();
      if (left > 0) stop("继续");
    } else {
      if (!left) left = duration;
      statusText.textContent = "";
      end = Date.now() + left;
      start.textContent = "暂停";
      interval = setInterval(tick, 200);
      tick();
    }
  });
  reset.addEventListener("click", () => {
    stop("开始");
    left = duration;
    statusText.textContent = "";
    draw();
  });
}
