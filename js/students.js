const studentsList = document.querySelector('#students-list');
const studentsAPI = 'https://hp-api.onrender.com/api/characters/students';

async function getStudents() {
  try {
    const result = await fetch(studentsAPI);
    if (!result.ok) {
      throw new Error(`Error : ${result.status}`);
    }
    const students = await result.json();
    const eightStudents = students.slice(0, 8);
    renderStudents(eightStudents);
    console.log(students[0].name);
    console.log(students.length);
    console.log(students);
  } catch (error) {
    console.log(error);
  }
}
getStudents();

function renderStudents(students) {
  const list = students
    .map(student => {
      const studentName = student.name || 'Unknown';
      const studentAlternativeName =
        student.alternate_names.find(element => {
          if (element) return element;
          else return undefined;
        }) ||
        student.species ||
        'Unknown';
      const studentHouse = student.house || 'Unknown';
      const studentBirthday = student.dateOfBirth || 'Unknown';
      const studentImage = student.image || 'Unknown';
      const studentSpecies = student.species || 'Unknown';
      const studentGender = student.gender || 'Unknown';
      const studentYear = student.yearOfBirth || 'Unknown';
      const studentWizard = student.wizard;
      const studentAncestry = student.ancestry || 'Unknown';
      const studentPatronus = student.patronus || 'Unknown';
      const studentActor = student.actor || 'Unknown';
      const studentAlive = student.alive;
      const studentEye = student.eyeColour || 'Unknown';
      const studentHair = student.hairColour || 'Unknown';
      const { wood, core, length } = student.wand || {};
      const wandParts = [];

      if (wood) wandParts.push(`wood : ${wood}`);
      if (core) wandParts.push(`core : ${core}`);
      if (length) wandParts.push(`length : ${length}`);

      const studentWand = wandParts.length ? wandParts.join(', ') : 'Unknown';
      const studentIsStaff = student.hogwartsStaff;
      const studentIsStudent = student.hogwartsStudent;
      return `
       <li class="students-section__item">
  <article class="card">
    <div class="card__inner">
      <div class="card__front">
        <img
          class="card__img"
          src="${studentImage}"
          alt="${studentName}"
        />
        <div class="card__overlay">
          <h3 class="card__name">${studentName}</h3>
          <ul class="card__info">
            <li>${studentAlternativeName}</li>
            <li>${studentHouse}</li>
            <li>${studentBirthday}</li>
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
      <p>Name: <span class="card__fullinfo">${studentName}</span></p>
<p class="card__backtext" >Alternative names: <span class="card__fullinfo">${studentAlternativeName}</span></p>
<p class="card__backtext" >Species: <span class="card__fullinfo">${studentSpecies}</span></p>
<p class="card__backtext" >Gender: <span class="card__fullinfo">${studentGender}</span></p>
<p class="card__backtext" >House: <span class="card__fullinfo">${studentHouse}</span></p>
<p class="card__backtext" >Date of birth: <span class="card__fullinfo">${studentBirthday}</span></p>
<p class="card__backtext" >Year of birth: <span class="card__fullinfo">${studentYear}</span></p>
<p class="card__backtext" >Wizard: <span class="card__fullinfo">${studentWizard}</span></p>
<p class="card__backtext" >Ancestry: <span class="card__fullinfo">${studentAncestry}</span></p>
<p class="card__backtext" >Eye colour: <span class="card__fullinfo">${studentEye}</span></p>
<p class="card__backtext" >Hair colour: <span class="card__fullinfo">${studentHair}</span></p>
<p class="card__backtext" >Wand: <span class="card__fullinfo">${studentWand}</span></p>
<p class="card__backtext" >Patronus: <span class="card__fullinfo">${studentPatronus}</span></p>
<p class="card__backtext" >Hogwarts student: <span class="card__fullinfo">${studentIsStudent}</span></p>
<p class="card__backtext" >Hogwarts staff: <span class="card__fullinfo">${studentIsStaff}</span></p>
<p class="card__backtext" >Actor: <span class="card__fullinfo">${studentActor}</span></p>
<p class="card__backtext" >Alive: <span class="card__fullinfo">${studentAlive}</span></p>
      </div>
    </div>
  </article>
</li>

        `;
    })
    .join(' ');
  studentsList.innerHTML = list;
}
