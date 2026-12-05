// Michi Bingo - catálogo público de personajes
const SUPABASE_URL = "https://vldfoxloergymbceqbjg.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_uFo4sc3YoAMA5ZphXhotDQ_TzkfLLqW";

const grid = document.querySelector("#characters");
const status = document.querySelector("#catalog-status");
const storageBase = `${SUPABASE_URL}/storage/v1/object/public/michi-personajes/`;

function showMessage(message, className = "empty") {
  grid.innerHTML = "";
  const box = document.createElement("p");
  box.className = className;
  box.textContent = message;
  grid.append(box);
}

async function loadCharacters() {
  try {
    const endpoint = `${SUPABASE_URL}/rest/v1/characters?select=id,name,slug,image_path&active=eq.true&order=name.asc`;
    const response = await fetch(endpoint, {
      headers: {
        apikey: SUPABASE_PUBLISHABLE_KEY,
        Authorization: `Bearer ${SUPABASE_PUBLISHABLE_KEY}`
      }
    });
    if (!response.ok) {
      throw new Error(`Supabase respondió ${response.status}. Revisa la política de lectura de characters.`);
    }
    const characters = await response.json();
    if (!characters.length) {
      showMessage("Todavía no encontramos personajes activos.");
      status.textContent = "Catálogo vacío";
      return;
    }

    grid.innerHTML = "";
    for (const character of characters) {
      const card = document.createElement("article");
      card.className = "character-card";

      const image = document.createElement("img");
      image.loading = "lazy";
      image.alt = character.name;
      image.src = storageBase + encodeURIComponent(character.image_path || "");
      image.onerror = () => { image.alt = `Imagen no disponible: ${character.name}`; };

      const name = document.createElement("h3");
      name.textContent = character.name;

      card.append(image, name);
      grid.append(card);
    }
    status.textContent = `${characters.length} personajes listos para jugar`;
  } catch (error) {
    console.error(error);
    showMessage("No pudimos cargar los personajes. Revisa la conexión con Supabase y vuelve a intentarlo.", "error");
    status.textContent = "No se pudo conectar";
  }
}

loadCharacters();
