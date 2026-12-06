const URL = "https://vldfoxloergymbceqbjg.supabase.co";
const KEY = "sb_publishable_uFo4sc3YoAMA5ZphXhotDQ_TzkfLLqW";
const IMG = `${URL}/storage/v1/object/public/michi-personajes/`;

let cats = [];
let selectedCat = null;
let joinedPlayer = null;

const $ = selector => document.querySelector(selector);

function imageUrl(cat) {
  return IMG + encodeURIComponent(cat.image_path);
}

async function load() {
  try {
    const response = await fetch(
      `${URL}/rest/v1/characters?select=id,name,image_path&active=eq.true&order=name.asc`,
      { headers: { apikey: KEY, Authorization: `Bearer ${KEY}` } }
    );
    if (!response.ok) throw Error(`Supabase respondió ${response.status}`);
    cats = await response.json();
    renderCatalog();
    renderAvatarPicker();
    $("#catalog-status").textContent = `${cats.length} personajes disponibles`;
    $("#avatar-status").textContent = cats.length
      ? "¡Elige a tu compañero de juego!"
      : "No hay personajes disponibles.";
  } catch (error) {
    $("#catalog-status").textContent = "No se pudieron cargar los personajes.";
    $("#avatar-status").textContent = "No se pudieron cargar los michis. Recarga la página para intentarlo otra vez.";
    console.error("Error al cargar los michis:", error);
  }
}

function renderCatalog() {
  const catalog = $("#catalog");
  catalog.replaceChildren();
  cats.forEach(cat => {
    const item = document.createElement("div");
    item.className = "cat";
    const img = document.createElement("img");
    img.src = imageUrl(cat);
    img.alt = cat.name;
    img.loading = "lazy";
    item.append(img);
    catalog.append(item);
  });
}

function renderAvatarPicker() {
  const picker = $("#avatar-picker");
  picker.replaceChildren();
  cats.forEach(cat => {
    const option = document.createElement("button");
    option.type = "button";
    option.className = "avatar-option";
    option.setAttribute("aria-label", `Elegir a ${cat.name}`);
    option.setAttribute("aria-pressed", "false");
    const img = document.createElement("img");
    img.src = imageUrl(cat);
    img.alt = "";
    img.loading = "lazy";
    const name = document.createElement("span");
    name.textContent = cat.name;
    option.append(img, name);
    option.addEventListener("click", () => selectAvatar(cat));
    picker.append(option);
  });
}

function selectAvatar(cat) {
  selectedCat = cat;
  document.querySelectorAll(".avatar-option").forEach(button => {
    const active = button.getAttribute("aria-label") === `Elegir a ${cat.name}`;
    button.classList.toggle("selected", active);
    button.setAttribute("aria-pressed", String(active));
  });
  $("#selected-avatar-img").src = imageUrl(cat);
  $("#selected-avatar-img").alt = cat.name;
  $("#selected-avatar-name").textContent = `Elegiste a ${cat.name}`;
  $("#selected-preview").hidden = false;
  updateJoinButton();
}

function updateJoinButton() {
  $("#join").disabled = !($("#player").value.trim() && selectedCat);
}

$("#player").addEventListener("input", updateJoinButton);

$("#join").addEventListener("click", () => {
  const name = $("#player").value.trim();
  if (!name || !selectedCat) return;
  joinedPlayer = { name, avatar: selectedCat };
  $("#welcome-name").textContent = name;
  $("#welcome-avatar").src = imageUrl(selectedCat);
  $("#welcome-avatar").alt = selectedCat.name;
  $("#welcome").hidden = false;
  $("#join-status").textContent = "Ingreso confirmado en esta demostración.";
  $("#join").disabled = true;
  $("#player").disabled = true;
  document.querySelectorAll(".avatar-option").forEach(button => button.disabled = true);
  $("#generate").disabled = cats.length < 24;
  $("#welcome").scrollIntoView({ behavior: "smooth", block: "nearest" });
});

function shuffle(array) {
  const result = [...array];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

$("#generate").addEventListener("click", () => {
  if (!joinedPlayer || cats.length < 24) return;
  const picked = shuffle(cats).slice(0, 24);
  let k = 0;
  const wrap = document.createElement("div");
  const title = document.createElement("h3");
  title.textContent = `Cartón de ${joinedPlayer.name}`;
  wrap.append(title);
  const grid = document.createElement("div");
  grid.className = "bingo";
  for (let n = 0; n < 25; n++) {
    const cell = document.createElement("div");
    cell.className = "cell";
    if (n === 12) {
      cell.classList.add("free");
      cell.textContent = "LIBRE 🐾";
    } else {
      const cat = picked[k++];
      const img = document.createElement("img");
      img.src = imageUrl(cat);
      img.alt = cat.name;
      cell.append(img);
      cell.addEventListener("click", () => cell.classList.toggle("marked"));
    }
    grid.append(cell);
  }
  wrap.append(grid);
  $("#board").replaceChildren(wrap);
});

load();

