// ============================
// 1) Galería tipo Amazon
// ============================
// Cambia la imagen principal cuando se hace clic en una miniatura
document.querySelectorAll(".gallery").forEach(gallery => {
  const mainImg = gallery.querySelector(".main-image img");
  const thumbs = gallery.querySelectorAll(".thumbnails img");

  thumbs.forEach(thumb => {
    thumb.addEventListener("click", () => {
      mainImg.src = thumb.src;
    });
  });
});

// ============================
// 2) Registro A/B (preferencia)
// ============================
const KEY = "ab_airtag_results_v1";

function loadResults() {
  const raw = localStorage.getItem(KEY);
  if (!raw) return { A: 0, B: 0, events: [] };
  try { return JSON.parse(raw); }
  catch { return { A: 0, B: 0, events: [] }; }
}

function saveResults(data) {
  localStorage.setItem(KEY, JSON.stringify(data));
}

function render() {
  const data = loadResults();
  document.getElementById("countA").textContent = data.A;
  document.getElementById("countB").textContent = data.B;
}

// clic en A o B
document.addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-choice]");
  if (!btn) return;

  const choice = btn.dataset.choice; // "A" o "B"
  const data = loadResults();

  data[choice] += 1;
  data.events.push({
    choice,
    ts: new Date().toISOString()
  });

  saveResults(data);
  render();

  // feedback rápido
  const originalText = btn.textContent;
  btn.textContent = `¡Elección ${choice} registrada!`;
  setTimeout(() => { btn.textContent = originalText; }, 800);
});

// reset
document.getElementById("btnReset").addEventListener("click", () => {
  localStorage.removeItem(KEY);
  document.getElementById("exportBox").textContent = "";
  render();
});

// export JSON
document.getElementById("btnExport").addEventListener("click", () => {
  const data = loadResults();
  document.getElementById("exportBox").textContent = JSON.stringify(data, null, 2);
});

render();
