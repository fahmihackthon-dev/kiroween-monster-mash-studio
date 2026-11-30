/* Monster Mash Studio — all logic client-side, zero backend, zero tracking.
   Data is deterministic-ish random: every generation draws from curated
   tables so results are always coherent, never nonsense. Favorites, votes
   and contest entries persist in localStorage under keys prefixed "mms_". */
"use strict";

/* ---------- Data tables ---------- */
const MONSTERS = [
  { id: "vampire", name: "Countess Velveeta", emoji: "🧛", type: "undead", scare: 7, vibe: "classic",
    blurb: "A vampire countess who collects vintage capes and refuses to be photographed before midnight.",
    power: "Hypnotic stare & bat transformation", weakness: "Garlic bread (she loves it, it loves her not)" },
  { id: "frankenstein", name: "Frankie Bolt", emoji: "🧟", type: "construct", scare: 6, vibe: "classic",
    blurb: "Stitched together from spare parts and pure optimism. Afraid of thunderstorms, ironically.",
    power: "Super strength & lightning-charged hugs", weakness: "Loses a bolt when nervous" },
  { id: "witch", name: "Wanda Web", emoji: "🧙", type: "spirit", scare: 5, vibe: "classic",
    blurb: "Brewed 10,000 potions. Her black cat runs the actual business.",
    power: "Potion brewing & broomstick racing", weakness: "Allergic to her own sneezes" },
  { id: "ghost", name: "Sir Boo", emoji: "👻", type: "spirit", scare: 4, vibe: "cute",
    blurb: "A polite ghost who haunts only houses with good Wi-Fi.",
    power: "Phasing through walls & perfect mimicry", weakness: "Vacuum cleaners" },
  { id: "werewolf", name: "Luna Fang", emoji: "🐺", type: "beast", scare: 8, vibe: "scary",
    blurb: "Transforms at the full moon. Day job: dog groomer. The irony is not lost on her.",
    power: "Moon-powered speed & senses", weakness: "Squeaky toys" },
  { id: "zombie", name: "Zed Shuffle", emoji: "🧟‍♂️", type: "undead", scare: 6, vibe: "funny",
    blurb: "A zombie who only craves brains… in the academic sense. He is doing a PhD.",
    power: "Never sleeps, never quits", weakness: "Stairs. Always stairs." },
  { id: "pumpkin", name: "Jack O'Lantern King", emoji: "🎃", type: "spirit", scare: 5, vibe: "cute",
    blurb: "The undisputed king of the pumpkin patch. His crown is a slightly bigger pumpkin.",
    power: "Fire glow & patch-wide teleport", weakness: "Squirrels with ambition" },
  { id: "mummy", name: "Professor Wrap", emoji: "🧻", type: "undead", scare: 5, vibe: "funny",
    blurb: "A 3,000-year-old Egyptologist who wrapped himself by accident and decided to own it.",
    power: "Ancient curses & infinite bandages", weakness: "Strong wind" },
  { id: "alien", name: "Zorp Glorp", emoji: "👽", type: "cosmic", scare: 3, vibe: "cosmic",
    blurb: "Came to Earth for Halloween, stayed for the candy corn. Regrets nothing.",
    power: "Telepathy & anti-gravity dancing", weakness: "Earth Wi-Fi passwords" },
  { id: "kraken", name: "Tentacula", emoji: "🦑", type: "beast", scare: 9, vibe: "scary",
    blurb: "A deep-sea horror who surfaces once a year to judge the costume contest. Harsh but fair.",
    power: "Eight arms, zero mercy", weakness: "Ticklish tentacles" },
  { id: "skeleton", name: "Bones Malone", emoji: "💀", type: "undead", scare: 4, vibe: "funny",
    blurb: "A skeleton jazz musician. His xylophone is, technically, himself.",
    power: "Bone-rattling rhythm", weakness: "Dogs. All dogs." },
  { id: "demon", name: "Lilith Ember", emoji: "😈", type: "cosmic", scare: 9, vibe: "scary",
    blurb: "A demon queen who traded her pitchfork for a microphone and now headlines the underworld.",
    power: "Hellfire karaoke", weakness: "Compliments (she melts)" },
];

const COSTUME_PARTS = {
  head: ["Pointed witch hat with LED stars", "Cracked porcelain mask", "Pumpkin helmet with glow eyes",
    "Horned demon crown", "Vampire widow's peak wig", "Frankenstein flat-top with bolts",
    "Ghost sheet with designer eye-holes", "Werewolf ears + snout prosthetic", "Mummy wrap headdress",
    "Alien antenna headband", "Skeleton hood", "Top hat with a tiny raven"],
  outfit: ["Tattered Victorian gown", "Lab coat splattered with glow-slime", "Cape lined with bats",
    "Patchwork monster suit", "Haunted ball gown", "Graveyard gardener overalls",
    "Cosmic void robe", "Pirate ghost coat", "Pumpkin patch farmer dungarees",
    "Spider-silk bodysuit", "Cursed carnival ringmaster tailcoat", "Moonlit knight armor"],
  accessory: ["Potion flask that bubbles", "Cursed pocket watch", "Tiny haunted lantern",
    "Spellbook with moving pages", "Plush bat sidekick", "Glowing crystal orb",
    "Candy bucket of doom", "Skeleton hand cane", "Fog machine backpack",
    "Talking skull prop", "Enchanted mirror shard", "Jar of (fake) eyeballs"],
  makeup: ["Cracked doll porcelain", "Green monster stitches", "Galaxy freckles",
    "Bloody vampire bite (fake)", "Glow-in-the-dark skeleton bones", "Spiderweb face paint",
    "Zombie decay gradient", "Starry night eyeshadow", "Pumpkin grin prosthetic",
    "Icy ghost pallor", "Demon ember glow", "Sugar-skull florals"],
  colors: ["Midnight purple & pumpkin orange", "Blood red & bone white", "Slime green & black",
    "Ghostly silver & violet", "Ember orange & charcoal", "Toxic lime & midnight",
    "Royal violet & gold", "Fog grey & electric teal"],
};
const VIBE_MAP = {
  classic: ["vampire", "frankenstein", "witch", "mummy"],
  scary: ["werewolf", "kraken", "demon", "zombie"],
  funny: ["zombie", "skeleton", "ghost", "mummy"],
  cute: ["ghost", "pumpkin", "alien", "skeleton"],
  cosmic: ["alien", "demon", "kraken", "witch"],
};
const BUDGETS = {
  diy: { label: "✂️ DIY / under $20", tip: "Thrift store + hot glue + glow sticks. Total: under $20." },
  mid: { label: "🛍️ Mid-range", tip: "Mix thrift finds with 2–3 statement props. Total: $20–$60." },
  epic: { label: "💎 Epic / showstopper", tip: "Full prosthetics, LED rig & fog machine. Total: $60+ — worth every scream." },
};
const STORY_OPENERS = [
  "The clock struck thirteen when {name} pushed open the door of the {setting}.",
  "Nobody had entered the {setting} in fifty years — until {name} did, on Halloween night.",
  "{name} had heard the warnings about the {setting}. {name} ignored every single one.",
  "The fog was so thick in the {setting} that {name} could hear their own heartbeat echo.",
];
const STORY_MIDDLES = [
  "Then {monster} stepped out of the shadows, {power}, and whispered: \"You took my costume.\"",
  "A cold laugh rolled through the dark. {monster} was waiting — and {monster} had been waiting for {name} specifically.",
  "The lights flickered. {monster} appeared, grinning, and offered {name} a deal: one wish, one price.",
  "{name} found a mirror. In it, {monster} stood behind them — but when {name} turned, the room was empty.",
];
const STORY_ENDINGS = [
  "And that is how {name} learned the truth: {twist}. The {setting} never lets anyone leave unchanged. 🎃",
  "By dawn, only a single footprint remained — and a note: \"Thanks for the costume. — {monster}\". Remember: {twist}.",
  "Some say {name} still wanders the {setting} every Halloween, laughing with {monster}. After all, {twist}.",
  "{name} escaped at sunrise, but every mirror since has shown {monster} smiling back. Because {twist}.",
];
const DEFAULT_CONTEST = [
  { name: "Frankie Bolt — Stitched & Styled", costume: "Patchwork monster suit, bolt headpiece, glow-slime lab coat", votes: 42 },
  { name: "Countess Velveeta — Midnight Gala", costume: "Tattered Victorian gown, cape lined with bats", votes: 37 },
  { name: "Jack O'Lantern King — Patch Royalty", costume: "Pumpkin helmet with glow eyes, farmer dungarees", votes: 31 },
  { name: "Zorp Glorp — Tourist from Zeta", costume: "Cosmic void robe, antenna headband, galaxy freckles", votes: 19 },
];

/* ---------- Helpers ---------- */
const $ = (s) => document.querySelector(s);
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
const store = {
  get(k, fallback) { try { return JSON.parse(localStorage.getItem(k)) ?? fallback; } catch { return fallback; } },
  set(k, v) { localStorage.setItem(k, JSON.stringify(v)); },
};
let toastTimer;
function toast(msg) {
  const t = $("#toast"); t.textContent = msg; t.hidden = false;
  clearTimeout(toastTimer); toastTimer = setTimeout(() => { t.hidden = true; }, 2600);
}
function fill(template, vars) {
  return template.replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? "");
}

/* ---------- Costume generator ---------- */
let currentCostume = null;
function generateCostume(surprise = false) {
  const vibe = surprise ? "any" : $("#vibeFilter").value;
  const budget = surprise ? "any" : $("#budgetFilter").value;
  const spook = surprise ? Math.floor(Math.random() * 10) + 1 : +$("#spookLevel").value;

  let pool = MONSTERS;
  if (vibe !== "any" && VIBE_MAP[vibe]) pool = MONSTERS.filter((m) => VIBE_MAP[vibe].includes(m.id));
  // Scare level biases the pick: higher scare level -> scarier monsters
  const scored = pool.map((m) => ({ m, d: Math.abs(m.scare - spook) + Math.random() * 2 }));
  scored.sort((a, b) => a.d - b.d);
  const monster = scored[0].m;

  const costume = {
    id: "costume-" + Date.now(),
    monster: monster.name, monsterEmoji: monster.emoji, monsterId: monster.id,
    vibe: vibe === "any" ? monster.vibe : vibe,
    head: pick(COSTUME_PARTS.head), outfit: pick(COSTUME_PARTS.outfit),
    accessory: pick(COSTUME_PARTS.accessory), makeup: pick(COSTUME_PARTS.makeup),
    colors: pick(COSTUME_PARTS.colors), spook,
    budget: budget === "any" ? pick(Object.keys(BUDGETS)) : budget,
    createdAt: new Date().toISOString(),
  };
  currentCostume = costume;
  renderCostume(costume);
  return costume;
}
function renderCostume(c) {
  const b = BUDGETS[c.budget];
  $("#costumeResult").innerHTML = `
    <h3>${c.monsterEmoji} ${c.monster} — Your Costume</h3>
    <div class="tag-row">
      <span class="tag">🎭 ${c.vibe}</span>
      <span class="tag scare">😱 Scare ${c.spook}/10</span>
      <span class="tag">${b.label}</span>
      <span class="tag">${c.colors}</span>
    </div>
    <dl class="costume-grid">
      <div><dt>Head</dt><dd>${c.head}</dd></div>
      <div><dt>Outfit</dt><dd>${c.outfit}</dd></div>
      <div><dt>Accessory</dt><dd>${c.accessory}</dd></div>
      <div><dt>Makeup</dt><dd>${c.makeup}</dd></div>
    </dl>
    <p class="muted">💡 ${b.tip} Wear it with confidence — monsters can smell fear (and great style).</p>`;
  $("#costumeActions").hidden = false;
  // Pre-fill contest form with this costume
  $("#contestCostume").value = `${c.head}; ${c.outfit}; ${c.accessory}; ${c.makeup} — ${c.colors}.`;
}
function costumeText(c) {
  return `🎃 MY HALLOWEEN COSTUME — ${c.monster}\nVibe: ${c.vibe} | Scare: ${c.spook}/10 | ${BUDGETS[c.budget].label}\nColors: ${c.colors}\nHead: ${c.head}\nOutfit: ${c.outfit}\nAccessory: ${c.accessory}\nMakeup: ${c.makeup}\n— Generated with Monster Mash Studio (Kiroween 2026)`;
}

/* ---------- Story generator ---------- */
let currentStory = null;
function generateStory() {
  const monster = MONSTERS.find((m) => m.id === $("#storyMonster").value) || pick(MONSTERS);
  const setting = $("#storySetting").value;
  const twist = $("#storyTwist").value;
  const name = $("#storyName").value.trim() || "our hero";
  const vars = { name, setting, twist, monster: monster.name, power: monster.power.toLowerCase() };
  const title = `The ${setting.replace(/^./, (ch) => ch.toUpperCase())} & ${monster.name}`;
  const body = [pick(STORY_OPENERS), pick(STORY_MIDDLES), pick(STORY_ENDINGS)]
    .map((t) => fill(t, vars)).join("\n\n");
  currentStory = { id: "story-" + Date.now(), title, body, monster: monster.name, setting, createdAt: new Date().toISOString() };
  $("#storyResult").innerHTML = `<p class="story-title">🕯️ ${title}</p><p>${body}</p>`;
  $("#storyActions").hidden = false;
}

/* ---------- Favorites (localStorage) ---------- */
function getFavs() { return store.get("mms_favorites", []); }
function saveFav(item) {
  const favs = getFavs();
  if (favs.some((f) => f.id === item.id)) { toast("Already in your favorites 💜"); return; }
  favs.unshift(item); store.set("mms_favorites", favs);
  renderFavs(); toast("Saved to favorites! 💜");
}
function renderFavs() {
  const favs = getFavs();
  $("#favCount").textContent = favs.length;
  const list = $("#favList");
  if (!favs.length) {
    list.innerHTML = `<p class="placeholder">Nothing saved yet — generate a costume or a story, then hit 💜 Save.</p>`;
    return;
  }
  list.innerHTML = "";
  favs.forEach((f) => {
    const div = document.createElement("div");
    div.className = "card fav-item";
    div.innerHTML = `<h4>${f.kind === "story" ? "📖" : "🎭"} ${f.title}</h4><p>${f.text}</p>`;
    const copyBtn = document.createElement("button");
    copyBtn.className = "btn btn-secondary btn-small"; copyBtn.textContent = "📋 Copy";
    copyBtn.onclick = () => { navigator.clipboard?.writeText(f.text); toast("Copied! 📋"); };
    const delBtn = document.createElement("button");
    delBtn.className = "btn btn-ghost btn-small"; delBtn.textContent = "Remove";
    delBtn.onclick = () => {
      store.set("mms_favorites", getFavs().filter((x) => x.id !== f.id));
      renderFavs(); toast("Removed from favorites.");
    };
    div.append(copyBtn, delBtn);
    list.appendChild(div);
  });
}

/* ---------- Gallery ---------- */
function renderGallery() {
  const q = $("#gallerySearch").value.trim().toLowerCase();
  const type = $("#galleryFilter").value;
  const sort = $("#gallerySort").value;
  let list = MONSTERS.filter((m) =>
    (type === "all" || m.type === type) &&
    (!q || (m.name + " " + m.blurb + " " + m.type + " " + m.vibe).toLowerCase().includes(q)));
  if (sort === "name") list.sort((a, b) => a.name.localeCompare(b.name));
  if (sort === "scare-desc") list.sort((a, b) => b.scare - a.scare);
  if (sort === "scare-asc") list.sort((a, b) => a.scare - b.scare);

  const grid = $("#galleryGrid");
  grid.innerHTML = "";
  $("#galleryEmpty").hidden = list.length > 0;
  list.forEach((m) => {
    const card = document.createElement("article");
    card.className = "card monster-card"; card.tabIndex = 0;
    card.setAttribute("role", "button"); card.setAttribute("aria-label", `View ${m.name}`);
    card.innerHTML = `
      <div class="monster-emoji">${m.emoji}</div>
      <div class="monster-body">
        <h3>${m.name}</h3>
        <span class="monster-type">${m.type} · ${m.vibe}</span>
        <p class="muted">${m.blurb}</p>
        <div class="scare-meter" title="Scare level ${m.scare}/10"><i style="width:${m.scare * 10}%"></i></div>
        <small>Scare ${m.scare}/10</small>
        <div class="monster-actions">
          <button class="btn btn-secondary btn-small fav-monster">💜 Adopt</button>
          <button class="btn btn-ghost btn-small details">Details →</button>
        </div>
      </div>`;
    const open = () => openModal(m);
    card.addEventListener("click", (e) => { if (!e.target.closest(".fav-monster")) open(); });
    card.addEventListener("keydown", (e) => { if (e.key === "Enter") open(); });
    card.querySelector(".details").onclick = (e) => { e.stopPropagation(); open(); };
    card.querySelector(".fav-monster").onclick = (e) => {
      e.stopPropagation();
      saveFav({ id: "monster-" + m.id, kind: "monster", title: `${m.emoji} ${m.name}`,
        text: `${m.blurb}\nPower: ${m.power}\nWeakness: ${m.weakness}` });
    };
    grid.appendChild(card);
  });
}
function openModal(m) {
  $("#modalBody").innerHTML = `
    <div style="font-size:3.5rem;text-align:center">${m.emoji}</div>
    <h2 id="modalTitle" style="text-align:center">${m.name}</h2>
    <p style="text-align:center"><span class="tag">${m.type}</span> <span class="tag">${m.vibe}</span> <span class="tag scare">Scare ${m.scare}/10</span></p>
    <p>${m.blurb}</p>
    <p><strong>💪 Power:</strong> ${m.power}</p>
    <p><strong>🕳️ Weakness:</strong> ${m.weakness}</p>
    <button id="modalFav" class="btn btn-primary">💜 Adopt ${m.name}</button>`;
  $("#modal").hidden = false;
  $("#modalFav").onclick = () => {
    saveFav({ id: "monster-" + m.id, kind: "monster", title: `${m.emoji} ${m.name}`,
      text: `${m.blurb}\nPower: ${m.power}\nWeakness: ${m.weakness}` });
    closeModal();
  };
}
function closeModal() { $("#modal").hidden = true; }

/* ---------- Contest ---------- */
function getEntries() { return store.get("mms_contest", DEFAULT_CONTEST); }
function getVoted() { return store.get("mms_voted", []); }
function renderContest() {
  const entries = [...getEntries()].sort((a, b) => b.votes - a.votes);
  const voted = new Set(getVoted());
  $("#contestCount").textContent = `(${entries.length} entries)`;
  const ol = $("#leaderboard"); ol.innerHTML = "";
  const medals = ["🥇", "🥈", "🥉"];
  entries.forEach((e, i) => {
    const li = document.createElement("li");
    li.innerHTML = `<span class="rank">${medals[i] || "🎃"}</span>
      <div class="lb-info"><strong>${e.name}</strong><small>${e.costume}</small></div>
      <span><strong>${e.votes}</strong> votes</span>`;
    const btn = document.createElement("button");
    btn.className = "btn btn-secondary btn-small vote-btn";
    btn.textContent = voted.has(e.name) ? "✓ Voted" : "👍 Vote";
    btn.disabled = voted.has(e.name);
    btn.onclick = () => {
      const all = getEntries();
      const target = all.find((x) => x.name === e.name);
      if (target) { target.votes += 1; store.set("mms_contest", all); }
      store.set("mms_voted", [...getVoted(), e.name]);
      renderContest(); toast(`Voted for ${e.name}! 🗳️`);
    };
    li.appendChild(btn);
    ol.appendChild(li);
  });
}

/* ---------- Init & wiring ---------- */
function init() {
  // Stats
  const combos = Object.values(COSTUME_PARTS).reduce((a, p) => a * p.length, 1) * MONSTERS.length;
  $("#statCostumes").textContent = combos.toLocaleString("en-US");
  $("#statMonsters").textContent = MONSTERS.length;

  // Story monster select
  $("#storyMonster").innerHTML = MONSTERS.map((m) => `<option value="${m.id}">${m.emoji} ${m.name}</option>`).join("");

  // Costume generator
  $("#spookLevel").addEventListener("input", (e) => { $("#spookOut").textContent = e.target.value; });
  $("#generateBtn").onclick = () => { generateCostume(); toast("The cauldron bubbles… costume brewed! 🎃"); };
  $("#surpriseBtn").onclick = () => { generateCostume(true); toast("Surprise! A wild costume appears! 👻"); };
  $("#rerollBtn").onclick = () => generateCostume();
  $("#saveCostumeBtn").onclick = () => {
    if (currentCostume) saveFav({ id: currentCostume.id, kind: "costume",
      title: `${currentCostume.monsterEmoji} ${currentCostume.monster} costume`,
      text: costumeText(currentCostume) });
  };
  $("#copyCostumeBtn").onclick = () => {
    if (currentCostume) { navigator.clipboard?.writeText(costumeText(currentCostume)); toast("Costume copied! 📋"); }
  };
  $("#enterContestBtn").onclick = () => {
    if (!currentCostume) return;
    $("#contestName").value = $("#contestName").value || `Fahmi as ${currentCostume.monster}`;
    $("#contestCostume").value = costumeText(currentCostume).split("\n").slice(1).join(" ");
    document.querySelector("#contest").scrollIntoView({ behavior: "smooth" });
    toast("Costume loaded into the contest form — hit Submit! 🏆");
  };

  // Stories
  $("#storyBtn").onclick = generateStory;
  $("#saveStoryBtn").onclick = () => {
    if (currentStory) saveFav({ id: currentStory.id, kind: "story", title: currentStory.title, text: currentStory.body });
  };
  $("#copyStoryBtn").onclick = () => {
    if (currentStory) { navigator.clipboard?.writeText(`${currentStory.title}\n\n${currentStory.body}`); toast("Story copied! 📋"); }
  };
  $("#readAloudBtn").onclick = () => {
    if (!currentStory || !("speechSynthesis" in window)) { toast("Read-aloud is not supported in this browser."); return; }
    speechSynthesis.cancel();
    speechSynthesis.speak(new SpeechSynthesisUtterance(`${currentStory.title}. ${currentStory.body}`));
    toast("Reading aloud… 🔊 (use your browser controls to stop)");
  };

  // Gallery
  ["gallerySearch", "galleryFilter", "gallerySort"].forEach((id) =>
    document.getElementById(id).addEventListener("input", renderGallery));
  $("#modalClose").onclick = closeModal;
  $("#modal").addEventListener("click", (e) => { if (e.target.id === "modal") closeModal(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeModal(); });

  // Contest
  $("#contestSubmitBtn").onclick = () => {
    const name = $("#contestName").value.trim();
    const costume = $("#contestCostume").value.trim();
    const msg = $("#contestMsg");
    if (!name || !costume) { msg.textContent = "Please fill in both your name and costume first. 🎃"; msg.className = "form-msg err"; return; }
    const entries = getEntries();
    if (entries.some((e) => e.name.toLowerCase() === name.toLowerCase())) {
      msg.textContent = "That entry name is already on the board — try a twist on it!"; msg.className = "form-msg err"; return;
    }
    entries.push({ name, costume, votes: 0 });
    store.set("mms_contest", entries);
    renderContest();
    msg.textContent = `🎉 "${name}" is in the contest! Good luck — may the spookiest win.`; msg.className = "form-msg ok";
    $("#contestName").value = ""; $("#contestCostume").value = "";
  };
  $("#resetVotesBtn").onclick = () => {
    store.set("mms_voted", []); store.set("mms_contest", DEFAULT_CONTEST);
    renderContest(); toast("Votes reset to the default leaderboard.");
  };

  // Favorites
  $("#exportFavBtn").onclick = () => {
    const favs = getFavs();
    if (!favs.length) { toast("Nothing to export yet — save a favorite first!"); return; }
    const text = "MONSTER MASH STUDIO — MY FAVORITES\n" + "=".repeat(40) + "\n\n" +
      favs.map((f) => `${f.title}\n${f.text}`).join("\n\n---\n\n");
    const blob = new Blob([text], { type: "text/plain" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob); a.download = "monster-mash-favorites.txt"; a.click();
    URL.revokeObjectURL(a.href); toast("Favorites exported! ⬇️");
  };
  $("#clearFavBtn").onclick = () => {
    if (!getFavs().length) { toast("Favorites are already empty."); return; }
    if (confirm("Clear all favorites? This cannot be undone.")) {
      store.set("mms_favorites", []); renderFavs(); toast("Favorites cleared. 🗑️");
    }
  };

  // Spooky mode + smooth scroll buttons
  $("#spookyToggle").onclick = (e) => {
    const on = document.body.classList.toggle("spooky");
    e.currentTarget.setAttribute("aria-pressed", String(on));
    e.currentTarget.textContent = on ? "👻 Spooky Mode: ON" : "👻 Spooky Mode";
    toast(on ? "Spooky mode ON… the lights flicker. 🕯️" : "Spooky mode off. Phew.");
  };
  document.querySelectorAll("[data-scroll]").forEach((b) =>
    b.addEventListener("click", () => document.querySelector(b.dataset.scroll)?.scrollIntoView({ behavior: "smooth" })));

  renderGallery(); renderFavs(); renderContest();
}
document.addEventListener("DOMContentLoaded", init);
