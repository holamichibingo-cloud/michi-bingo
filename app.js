
const URL = "https://vldfoxloergymbceqbjg.supabase.co";
const KEY = "sb_publishable_uFo4sc3YoAMA5ZphXhotDQ_TzkfLLqW";
const IMG = `${URL}/storage/v1/object/public/michi-personajes/`;

let cats = [];

// Cargar los 36 personajes desde Supabase
async function load() {
  try {
    const response = await fetch(
      `${URL}/rest/v1/characters?select=id,name,image_path&active=eq.true&order=name.asc`,
      {
        headers: {
          apikey: KEY,
          Authorization: `Bearer ${KEY}`
        }
      }
    );

    if (!response.ok) {
      throw Error(response.status);
    }

    cats = await response.json();

    // Mostrar el catálogo de personajes
    const catalog = document.querySelector("#catalog");
    catalog.replaceChildren();

    cats.forEach(cat => {
      const item = document.createElement("div");
      item.className = "cat";

      const img = document.createElement("img");
      img.src = IMG + encodeURIComponent(cat.image_path);
      img.alt = cat.name;

      const name = document.createElement("div");
      name.textContent = cat.name;

      item.append(img, name);
      catalog.append(item);
    });

    document.querySelector("#catalog-status").textContent =
      `${cats.length} personajes disponibles`;

    document.querySelector("#status").textContent =
      "¡Los michis están listos!";

    document.querySelector("#generate").disabled =
      cats.length < 24;

  } catch (error) {
    document.querySelector("#status").textContent =
      "No se pudieron cargar los personajes";

    console.error("Error al cargar los michis:", error);
  }
}

// Mezclar aleatoriamente los personajes
function shuffle(array) {
  const result = [...array];

  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));

    [result[i], result[j]] = [result[j], result[i]];
  }

  return result;
}

// Generar el cartón del jugador
document.querySelector("#generate").addEventListener("click", () => {
  if (cats.length < 24) {
    return;
  }

  const picked = shuffle(cats).slice(0, 24);
  let k = 0;

  const wrap = document.createElement("div");

  // Nombre del jugador
  const title = document.createElement("h3");

  const player =
    document.querySelector("#player").value.trim() || "Jugador/a";

  title.textContent = `Cartón de ${player}`;
  wrap.append(title);

  // Crear cuadrícula de 5 x 5
  const grid = document.createElement("div");
  grid.className = "bingo";

  for (let n = 0; n < 25; n++) {
    const cell = document.createElement("div");
    cell.className = "cell";

    // Casilla central libre
    if (n === 12) {
      cell.classList.add("free");
      cell.textContent = "LIBRE 🐾";

    } else {
      const cat = picked[k++];

      const img = document.createElement("img");
      img.src = IMG + encodeURIComponent(cat.image_path);
      img.alt = cat.name;

      // Una sola ilustración por casilla
      cell.append(img);

      // Marcar o desmarcar casilla
      cell.addEventListener("click", () => {
        cell.classList.toggle("marked");
      });
    }

    grid.append(cell);
  }

  wrap.append(grid);

  document.querySelector("#board").replaceChildren(wrap);
});

// Iniciar aplicación
load();

