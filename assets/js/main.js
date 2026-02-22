const pokemons = [
  { number: 1, name: "Bulbasaur", types: ["Grass", "Poison"] },
  { number: 2, name: "Ivysaur", types: ["Grass", "Poison"] },
  { number: 3, name: "Venusaur", types: ["Grass", "Poison"] },
  { number: 4, name: "Charmander", types: ["Fire"] },
  { number: 5, name: "Charmeleon", types: ["Fire"] },
  { number: 6, name: "Charizard", types: ["Fire", "Flying"] },
  { number: 7, name: "Squirtle", types: ["Water"] },
  { number: 8, name: "Wartortle", types: ["Water"] },
  { number: 9, name: "Blastoise", types: ["Water"] },
  { number: 25, name: "Pikachu", types: ["Electric"] },
];

const pokemonList = document.getElementById("pokemonList");

function formatNumber(number) {
  return `#${String(number).padStart(3, "0")}`;
}

function getPokemonImage(number) {
  return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${number}.png`;
}

function getPokemonAnimatedImage(number) {
  return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/${number}.gif`;
}

function normalizeType(type) {
  return type.toLowerCase();
}

function convertPokemonToHtml(pokemon) {
  const mainType = normalizeType(pokemon.types[0]);
  const typesHtml = pokemon.types
    .map((type) => {
      const typeClass = normalizeType(type);
      return `<li class="type type-${typeClass}">${type}</li>`;
    })
    .join("");

  return `
    <li class="pokemon ${mainType}">
      <span class="number">${formatNumber(pokemon.number)}</span>
      <span class="name">${pokemon.name}</span>
      <div class="detail">
        <ol class="types">${typesHtml}</ol>
        <img
          src="${getPokemonAnimatedImage(pokemon.number)}"
          alt="${pokemon.name}"
          onerror="this.onerror=null;this.src='${getPokemonImage(pokemon.number)}';"
          loading="lazy"
          decoding="async"
        />
      </div>
    </li>
  `;
}

function renderPokemons(items) {
  if (!pokemonList) return;
  pokemonList.innerHTML = items.map(convertPokemonToHtml).join("");
}

renderPokemons(pokemons);