/* ============================================================================
 *  7 A 0 — EDIÇÃO CELESTE  |  Lógica do jogo
 *
 *  Fluxo (igual ao 7 a 0 original):
 *   1) O sistema SORTEIA um elenco campeão do Cruzeiro.
 *   2) Você ESCOLHE UM atleta daquele elenco e define a POSIÇÃO em que ele
 *      vai atuar no seu time (respeitando a compatibilidade da vaga).
 *   3) Se não gostar do elenco sorteado, pode SORTEAR OUTRO.
 *   4) Repete posição por posição até completar os 11 titulares.
 *   5) No fim, sua escalação recebe uma NOTA (média dos atletas).
 *
 *  Modos:
 *   - Clássico  : notas dos atletas visíveis (mais fácil).
 *   - Almanaque : notas ocultas — vale o conhecimento da história celeste.
 * ========================================================================== */

const State = {
  mode: "classico",        // "classico" | "almanaque"
  slots: {},               // { slotId: { ...player, fromSquadId } }
  usedPlayers: new Set(),  // "squadId::nome" já escalados
  currentSquad: null,      // elenco sorteado no momento
  selectedPlayerIdx: null, // índice do atleta selecionado no elenco atual
  reSorteios: 0,           // contador de re-sorteios
  picksOrder: [],          // ordem de preenchimento (para desfazer)
};

/* ----------------------------- Utilidades ------------------------------- */

const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => Array.from(document.querySelectorAll(sel));

function pickRandom(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

// Vagas ainda abertas na formação
function emptySlots() {
  return FORMATION.filter((slot) => !State.slots[slot.id]);
}

// O atleta cabe em alguma vaga aberta?
function playerFitsAnySlot(player) {
  return emptySlots().some((slot) => slot.accepts.includes(player.pos));
}

// Vagas abertas compatíveis com a posição do atleta
function compatibleSlots(player) {
  return emptySlots().filter((slot) => slot.accepts.includes(player.pos));
}

function playerKey(squadId, name) {
  return `${squadId}::${name}`;
}

/* ----------------------------- Sorteio ---------------------------------- */

// Sorteia um elenco que tenha PELO MENOS um atleta encaixável numa vaga aberta.
function drawSquad() {
  const open = emptySlots();
  if (open.length === 0) return null;

  // Categorias ainda necessárias
  const neededCats = new Set();
  open.forEach((slot) => slot.accepts.forEach((c) => neededCats.add(c)));

  // Elencos que ainda têm algum atleta útil (não escalado e que encaixe)
  const candidates = SQUADS.filter((squad) =>
    squad.players.some(
      (p) =>
        !State.usedPlayers.has(playerKey(squad.id, p.name)) &&
        playerFitsAnySlot(p)
    )
  );

  const pool = candidates.length ? candidates : SQUADS;
  return pickRandom(pool);
}

function newDraw(isReSorteio) {
  const squad = drawSquad();
  if (!squad) return;
  State.currentSquad = squad;
  State.selectedPlayerIdx = null;
  if (isReSorteio) State.reSorteios++;
  renderSquad();
  renderHUD();
}

/* ----------------------------- Render ----------------------------------- */

function renderHUD() {
  const filled = Object.keys(State.slots).length;
  $("#hud-progress").textContent = `${filled}/11`;
  $("#hud-resorteios").textContent = State.reSorteios;

  const modeLabel = State.mode === "classico" ? "Clássico" : "Almanaque";
  $("#hud-mode").textContent = modeLabel;

  // Nota parcial (média dos já escalados)
  const picked = Object.values(State.slots);
  if (picked.length) {
    const media =
      picked.reduce((s, p) => s + p.rating, 0) / picked.length;
    $("#hud-nota").textContent = media.toFixed(1);
  } else {
    $("#hud-nota").textContent = "—";
  }
}

function renderSquad() {
  const squad = State.currentSquad;
  const box = $("#squad-card");
  if (!squad) {
    box.innerHTML = "";
    return;
  }

  const open = emptySlots();
  const nextSlots = open.map((s) => s.short).join(" · ");

  const playersHTML = squad.players
    .map((p, idx) => {
      const used = State.usedPlayers.has(playerKey(squad.id, p.name));
      const fits = playerFitsAnySlot(p);
      const disabled = used || !fits;
      const selected = State.selectedPlayerIdx === idx;
      const notaHTML =
        State.mode === "classico"
          ? `<span class="player-rating">${p.rating}</span>`
          : `<span class="player-rating hidden-rating">?</span>`;
      const tag = used
        ? `<span class="player-tag used">Escalado</span>`
        : !fits
        ? `<span class="player-tag full">Sem vaga</span>`
        : "";
      return `
        <button class="player ${selected ? "selected" : ""} ${
        disabled ? "disabled" : ""
      }" data-idx="${idx}" ${disabled ? "disabled" : ""}>
          ${notaHTML}
          <span class="player-info">
            <span class="player-name">${p.name}</span>
            <span class="player-pos pos-${p.pos}">${POS_NAMES[p.pos]}</span>
          </span>
          ${tag}
        </button>`;
    })
    .join("");

  box.innerHTML = `
    <div class="squad-header">
      <div class="squad-badge">${squad.year}</div>
      <div class="squad-title">
        <h2>${squad.comp}</h2>
        <p>${squad.desc}</p>
      </div>
    </div>
    <div class="squad-need">Vagas abertas: <strong>${nextSlots}</strong></div>
    <div class="player-list">${playersHTML}</div>
    <div class="squad-actions">
      <button id="btn-resorteio" class="btn btn-ghost">🎲 Sortear outro título</button>
      <button id="btn-confirmar" class="btn btn-primary" disabled>Escalar atleta →</button>
    </div>
  `;

  // Eventos dos atletas
  $$("#squad-card .player").forEach((el) => {
    if (el.disabled) return;
    el.addEventListener("click", () => {
      State.selectedPlayerIdx = Number(el.dataset.idx);
      renderSquad();
    });
  });

  $("#btn-resorteio").addEventListener("click", () => newDraw(true));
  const confirmBtn = $("#btn-confirmar");
  if (State.selectedPlayerIdx !== null) {
    confirmBtn.disabled = false;
    confirmBtn.addEventListener("click", openPositionChooser);
  }
}

function renderPitch() {
  const pitch = $("#pitch");
  pitch.innerHTML = FORMATION.map((slot) => {
    const p = State.slots[slot.id];
    const topPct = 8 + slot.row * 27; // 4 linhas
    const leftPct = 8 + (slot.col / 4) * 84;
    if (p) {
      const nota =
        State.mode === "classico"
          ? `<span class="pitch-rating">${p.rating}</span>`
          : "";
      return `
        <div class="pitch-slot filled" style="top:${topPct}%;left:${leftPct}%"
             data-slot="${slot.id}" title="Clique para remover">
          ${nota}
          <span class="pitch-name">${p.name}</span>
          <span class="pitch-pos">${slot.short}</span>
        </div>`;
    }
    return `
      <div class="pitch-slot empty" style="top:${topPct}%;left:${leftPct}%">
        <span class="pitch-plus">+</span>
        <span class="pitch-pos">${slot.short}</span>
      </div>`;
  }).join("");

  // Remover atleta ao clicar
  $$("#pitch .pitch-slot.filled").forEach((el) => {
    el.addEventListener("click", () => removeFromSlot(el.dataset.slot));
  });
}

/* ------------------------- Escolha de posição --------------------------- */

function openPositionChooser() {
  const squad = State.currentSquad;
  const player = squad.players[State.selectedPlayerIdx];
  const slots = compatibleSlots(player);

  // Se só há uma vaga compatível, escala direto.
  if (slots.length === 1) {
    assignToSlot(slots[0].id, player);
    return;
  }

  const optionsHTML = slots
    .map(
      (slot) => `
      <button class="pos-option" data-slot="${slot.id}">
        <span class="pos-option-short">${slot.short}</span>
        <span class="pos-option-label">${slot.label}</span>
      </button>`
    )
    .join("");

  $("#modal-title").textContent = `Onde o ${player.name} vai jogar?`;
  $("#modal-sub").textContent = `${POS_NAMES[player.pos]} — escolha a posição no seu time`;
  $("#modal-body").innerHTML = `<div class="pos-options">${optionsHTML}</div>`;
  $("#modal").classList.add("open");

  $$("#modal .pos-option").forEach((el) => {
    el.addEventListener("click", () => {
      assignToSlot(el.dataset.slot, player);
      closeModal();
    });
  });
}

function assignToSlot(slotId, player) {
  const squad = State.currentSquad;
  State.slots[slotId] = { ...player, fromSquadId: squad.id, fromTitle: squad.title };
  State.usedPlayers.add(playerKey(squad.id, player.name));
  State.picksOrder.push(slotId);
  State.selectedPlayerIdx = null;

  renderPitch();
  renderHUD();

  if (emptySlots().length === 0) {
    finishGame();
  } else {
    newDraw(false);
  }
}

function removeFromSlot(slotId) {
  const p = State.slots[slotId];
  if (!p) return;
  State.usedPlayers.delete(playerKey(p.fromSquadId, p.name));
  delete State.slots[slotId];
  State.picksOrder = State.picksOrder.filter((s) => s !== slotId);
  renderPitch();
  renderHUD();
  // Garante que há um elenco em tela para continuar escalando
  if (!State.currentSquad || !State.currentSquad.players.some((pl) =>
      !State.usedPlayers.has(playerKey(State.currentSquad.id, pl.name)) &&
      playerFitsAnySlot(pl))) {
    newDraw(false);
  } else {
    renderSquad();
  }
}

function closeModal() {
  $("#modal").classList.remove("open");
}

/* ------------------------------ Final ----------------------------------- */

function verdict(media) {
  if (media >= 90) return { placar: "7 a 0", txt: "GOLEADA HISTÓRICA! Time dos sonhos celeste.", cls: "v-top" };
  if (media >= 87) return { placar: "5 a 1", txt: "Esquadrão! Pouca gente segura esse time.", cls: "v-great" };
  if (media >= 84) return { placar: "3 a 1", txt: "Timaço! Briga por todos os títulos.", cls: "v-good" };
  if (media >= 81) return { placar: "2 a 1", txt: "Time competitivo, mas dá pra melhorar.", cls: "v-mid" };
  return { placar: "1 a 0", txt: "Suado... revise suas escolhas no próximo sorteio!", cls: "v-low" };
}

function finishGame() {
  const picked = FORMATION.map((slot) => ({ slot, p: State.slots[slot.id] }));
  const media =
    picked.reduce((s, x) => s + x.p.rating, 0) / picked.length;
  const v = verdict(media);

  const listHTML = picked
    .map(
      ({ slot, p }) => `
      <li>
        <span class="res-pos">${slot.short}</span>
        <span class="res-name">${p.name}</span>
        <span class="res-from">${p.fromSquadId}</span>
        <span class="res-rating">${p.rating}</span>
      </li>`
    )
    .join("");

  $("#result-placar").textContent = v.placar;
  $("#result-placar").className = `result-placar ${v.cls}`;
  $("#result-media").textContent = media.toFixed(1);
  $("#result-verdict").textContent = v.txt;
  $("#result-list").innerHTML = listHTML;
  $("#result-resorteios").textContent = State.reSorteios;

  $("#screen-game").classList.remove("active");
  $("#screen-result").classList.add("active");
}

/* ------------------------------ Compartilhar ----------------------------- */

function buildShareText() {
  const picked = FORMATION.map((slot) => {
    const p = State.slots[slot.id];
    return `${slot.short}: ${p.name} (${p.fromSquadId})`;
  });
  const media =
    Object.values(State.slots).reduce((s, p) => s + p.rating, 0) / 11;
  return (
    `⭐ 7 A 0 — EDIÇÃO CELESTE ⭐\n` +
    `Minha escalação dos sonhos do Cruzeiro (nota ${media.toFixed(1)}):\n\n` +
    picked.join("\n") +
    `\n\nMonte a sua! 🦊💙`
  );
}

/* ------------------------------ Controle de telas ------------------------ */

function startGame(mode) {
  State.mode = mode;
  State.slots = {};
  State.usedPlayers = new Set();
  State.currentSquad = null;
  State.selectedPlayerIdx = null;
  State.reSorteios = 0;
  State.picksOrder = [];

  $("#screen-start").classList.remove("active");
  $("#screen-result").classList.remove("active");
  $("#screen-game").classList.add("active");

  renderPitch();
  renderHUD();
  newDraw(false);
}

function resetToStart() {
  $("#screen-game").classList.remove("active");
  $("#screen-result").classList.remove("active");
  $("#screen-start").classList.add("active");
}

/* ------------------------------ Boot ------------------------------------ */

document.addEventListener("DOMContentLoaded", () => {
  $("#btn-classico").addEventListener("click", () => startGame("classico"));
  $("#btn-almanaque").addEventListener("click", () => startGame("almanaque"));

  $("#btn-restart").addEventListener("click", () => startGame(State.mode));
  $("#btn-home").addEventListener("click", resetToStart);
  $("#btn-voltar").addEventListener("click", () => {
    if (confirm("Sair desta partida e voltar ao início?")) resetToStart();
  });

  $("#modal-close").addEventListener("click", closeModal);
  $("#modal").addEventListener("click", (e) => {
    if (e.target.id === "modal") closeModal();
  });

  $("#btn-share").addEventListener("click", async () => {
    const text = buildShareText();
    try {
      if (navigator.share) {
        await navigator.share({ title: "7 a 0 — Edição Celeste", text });
      } else {
        await navigator.clipboard.writeText(text);
        const b = $("#btn-share");
        const old = b.textContent;
        b.textContent = "✅ Copiado!";
        setTimeout(() => (b.textContent = old), 1800);
      }
    } catch (_) {
      /* usuário cancelou */
    }
  });
});
