const staffList = document.querySelector('#staff-list');
const staffAPI = 'https://hp-api.onrender.com/api/characters/staff';

async function getstaff() {
  try {
    const result = await fetch(staffAPI);
    if (!result.ok) {
      throw new Error(`Error : ${result.status}`);
    }
    const staff = await result.json();
    const eightstaff = staff.slice(0, 8);
    renderstaff(eightstaff);
    console.log(staff[0].name);
    console.log(staff.length);
    console.log(staff);
  } catch (error) {
    console.log(error);
  }
}
getstaff();

function renderstaff(staff) {
  const list = staff
    .map(employee => {
      const employeeName = employee.name || 'Unknown';
      const employeeAlternativeName =
        employee.alternate_names.find(element => {
          if (element) return element;
          else return undefined;
        }) ||
        employee.species ||
        'Unknown';
      const employeeHouse = employee.house || 'Unknown';
      const employeeBirthday = employee.dateOfBirth || 'Unknown';
      const employeeImage = employee.image || 'Unknown';
      const employeeSpecies = employee.species || 'Unknown';
      const employeeGender = employee.gender || 'Unknown';
      const employeeYear = employee.yearOfBirth || 'Unknown';
      const employeeWizard = employee.wizard;
      const employeeAncestry = employee.ancestry || 'Unknown';
      const employeePatronus = employee.patronus || 'Unknown';
      const employeeActor = employee.actor || 'Unknown';
      const employeeAlive = employee.alive;
      const employeeEye = employee.eyeColour || 'Unknown';
      const employeeHair = employee.hairColour || 'Unknown';
      const { wood, core, length } = employee.wand || {};
      const wandParts = [];

      if (wood) wandParts.push(`wood : ${wood}`);
      if (core) wandParts.push(`core : ${core}`);
      if (length) wandParts.push(`length : ${length}`);

      const employeeWand = wandParts.length ? wandParts.join(', ') : 'Unknown';
      const employeeIsStaff = employee.hogwartsStaff;
      const employeeIsemployee = employee.hogwartsStudent;
      return `
       <li class="staff-section__item">
          <article class="card">
            <div class="card__inner">
              <div class="card__front">
                <img
                  class="card__img"
                  src="${employeeImage}"
                  alt="${employeeName}"
                />
                <div class="card__overlay">
                  <h3 class="card__name">${employeeName}</h3>
                  <ul class="card__info">
                    <li>${employeeAlternativeName}</li>
                    <li>${employeeHouse}</li>
                    <li>${employeeBirthday}</li>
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
               <p>Name: <span class="card__fullinfo">${employeeName}</span></p>
<p class="card__backtext" >Alternative names: <span class="card__fullinfo">${employeeAlternativeName}</span></p>
<p class="card__backtext" >Species: <span class="card__fullinfo">${employeeSpecies}</span></p>
<p class="card__backtext" >Gender: <span class="card__fullinfo">${employeeGender}</span></p>
<p class="card__backtext" >House: <span class="card__fullinfo">${employeeHouse}</span></p>
<p class="card__backtext" >Date of birth: <span class="card__fullinfo">${employeeBirthday}</span></p>
<p class="card__backtext" >Year of birth: <span class="card__fullinfo">${employeeYear}</span></p>
<p class="card__backtext" >Wizard: <span class="card__fullinfo">${employeeWizard}</span></p>
<p class="card__backtext" >Ancestry: <span class="card__fullinfo">${employeeAncestry}</span></p>
<p class="card__backtext" >Eye colour: <span class="card__fullinfo">${employeeEye}</span></p>
<p class="card__backtext" >Hair colour: <span class="card__fullinfo">${employeeHair}</span></p>
<p class="card__backtext" >Wand: <span class="card__fullinfo">${employeeWand}</span></p>
<p class="card__backtext" >Patronus: <span class="card__fullinfo">${employeePatronus}</span></p>
<p class="card__backtext" >Hogwarts student: <span class="card__fullinfo">${employeeIsemployee}</span></p>
<p class="card__backtext" >Hogwarts staff: <span class="card__fullinfo">${employeeIsStaff}</span></p>
<p class="card__backtext" >Actor: <span class="card__fullinfo">${employeeActor}</span></p>
<p class="card__backtext" >Alive: <span class="card__fullinfo">${employeeAlive}</span></p>
              </div>
            </div>
          </article>
        </li>
        `;
    })
    .join(' ');
  staffList.innerHTML = list;
}
