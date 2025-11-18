const students_input = document.getElementById('students_input');
const add = document.getElementById('add');
const list = document.getElementById('list');

let students = JSON.parse(localStorage.getItem('students')) || [];

function saveStudents() {
  localStorage.setItem('students', JSON.stringify(students));
}

function renderStudents() {
  list.innerHTML = students
    .map((elem) => {
      return `
        <li data-id="${elem.id}">
          <span>${elem.name}</span>
          <button class="delete-btn" data-id="${elem.id}">Remove</button>
        </li>
      `;
    })
    .join('');
}

function addStudent() {
  if (!students_input.value.trim()) {
    alert('Value cannot be empty!');
    return;
  }

  const student = {
    name: students_input.value.trim(),
    id: Date.now(), 
  };

  students.push(student);
  students_input.value = '';
  saveStudents(); 
  renderStudents();
}

function removeStudent(id) {
  students = students.filter((el) => el.id != id);
  saveStudents(); 
  renderStudents();
}

add.addEventListener('click', addStudent);

list.addEventListener('click', (event) => {
  if (event.target.classList.contains('delete-btn')) {
    removeStudent(event.target.dataset.id);
  }
});

renderStudents();
