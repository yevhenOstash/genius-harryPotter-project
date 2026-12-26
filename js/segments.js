const segment = document.querySelector('#segment');
const placeList = document.querySelector('#place-list');
let activeHouse = 'gryffindor';

async function getHouseCharacters() {
  try {
    const result = await fetch(
      `https://hp-api.onrender.com/api/characters/house/${activeHouse}`,
    );
    if (!result.ok) {
      throw new Error(`Error : ${result.status}`);
    }
    const houseCharacters = await result.json();
    const eightHouseCharacters = houseCharacters.slice(0, 8);
    renderHouseCharacters(eightHouseCharacters);
    console.log(houseCharacters[0]?.name);
    console.log(houseCharacters.length);
    console.log(houseCharacters);
  } catch (error) {
    console.log(error);
  }
}

getHouseCharacters();

function renderHouseCharacters(houseCharacters) {
  const list = houseCharacters
    .map(character => {
      const characterName = character.name || 'Unknown';
      const characterAlternativeName = Array.isArray(character.alternate_names)
        ? character.alternate_names.find(element => element) ||
          character.species ||
          'Unknown'
        : character.species || 'Unknown';
      const characterHouse = character.house || 'Unknown';
      const characterBirthday = character.dateOfBirth || 'Unknown';
      const characterImage = character.image || 'Unknown';
      const characterSpecies = character.species || 'Unknown';
      const characterGender = character.gender || 'Unknown';
      const characterYear = character.yearOfBirth || 'Unknown';
      const characterWizard = character.wizard;
      const characterAncestry = character.ancestry || 'Unknown';
      const characterPatronus = character.patronus || 'Unknown';
      const characterActor = character.actor || 'Unknown';
      const characterAlive = character.alive;
      const characterEye = character.eyeColour || 'Unknown';
      const characterHair = character.hairColour || 'Unknown';
      const { wood, core, length } = character.wand || {};
      const wandParts = [];

      if (wood) wandParts.push(`wood : ${wood}`);
      if (core) wandParts.push(`core : ${core}`);
      if (length) wandParts.push(`length : ${length}`);

      const characterWand = wandParts.length ? wandParts.join(', ') : 'Unknown';
      const characterIsStaff = character.hogwartsStaff;
      const characterIsStudent = character.hogwartsStudent;

      return `
       <li class="place-section__item">
  <article class="card">
    <div class="card__inner">
      <div class="card__front">
        <img
          class="card__img"
          src="${characterImage}"
          alt="${characterName}"
        />
        <div class="card__overlay">
          <h3 class="card__name">${characterName}</h3>
          <ul class="card__info">
            <li>${characterAlternativeName}</li>
            <li>${characterHouse}</li>
            <li>${characterBirthday}</li>
          </ul>
          <button class="card__more" type="button">
            Більше інформації
            <svg
              class="card__arrow"
              width="30"
              height="20"
              aria-hidden="true"
            >
              <use href="#arrow"></use>
            </svg>
          </button>
        </div>
      </div>

      <div class="card__back">
      <p>Name: <span class="card__fullinfo">${characterName}</span></p>
<p class="card__backtext">Alternative names: <span class="card__fullinfo">${characterAlternativeName}</span></p>
<p class="card__backtext">Species: <span class="card__fullinfo">${characterSpecies}</span></p>
<p class="card__backtext">Gender: <span class="card__fullinfo">${characterGender}</span></p>
<p class="card__backtext">House: <span class="card__fullinfo">${characterHouse}</span></p>
<p class="card__backtext">Date of birth: <span class="card__fullinfo">${characterBirthday}</span></p>
<p class="card__backtext">Year of birth: <span class="card__fullinfo">${characterYear}</span></p>
<p class="card__backtext">Wizard: <span class="card__fullinfo">${characterWizard}</span></p>
<p class="card__backtext">Ancestry: <span class="card__fullinfo">${characterAncestry}</span></p>
<p class="card__backtext">Eye colour: <span class="card__fullinfo">${characterEye}</span></p>
<p class="card__backtext">Hair colour: <span class="card__fullinfo">${characterHair}</span></p>
<p class="card__backtext">Wand: <span class="card__fullinfo">${characterWand}</span></p>
<p class="card__backtext">Patronus: <span class="card__fullinfo">${characterPatronus}</span></p>
<p class="card__backtext">Hogwarts student: <span class="card__fullinfo">${characterIsStudent}</span></p>
<p class="card__backtext">Hogwarts staff: <span class="card__fullinfo">${characterIsStaff}</span></p>
<p class="card__backtext">Actor: <span class="card__fullinfo">${characterActor}</span></p>
<p class="card__backtext">Alive: <span class="card__fullinfo">${characterAlive}</span></p>
      </div>
    </div>
  </article>
</li>
      `;
    })
    .join(' ');
  placeList.innerHTML = list;
}

segment.addEventListener('click', event => {
  const button = event.target.closest('[data-house]');
  if (!button) return;
  const house = button.dataset.house;
  if (button.classList.contains('is-active')) return;
  const currentActive = segment.querySelector('.is-active');
  if (currentActive) currentActive.classList.remove('is-active');
  button.classList.add('is-active');
  activeHouse = house;
  getHouseCharacters();
});
