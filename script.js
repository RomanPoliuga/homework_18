const API_URL = 'http://localhost:3000/students';

const getBtn = document.getElementById('get-students-btn');
const tableBody = document.querySelector('#students-table tbody');
const form = document.getElementById('add-student-form');


async function getStudents() {
  const res = await fetch(API_URL);
  const students = await res.json();
  renderStudents(students);
}


function renderStudents(students) {
  tableBody.innerHTML = '';

  students.forEach(student => {
    const row = document.createElement('tr');

    row.innerHTML = `
      <td>${student.id}</td>
      <td>${student.name}</td>
      <td>${student.age}</td>
      <td>${student.course}</td>
      <td>${student.skills.join(', ')}</td>
      <td>${student.email}</td>
      <td>${student.isEnrolled ? 'Yes' : 'No'}</td>
      <td>
        <button onclick="updateStudent(${student.id})">Оновити</button>
        <button onclick="deleteStudent(${student.id})">Видалити</button>
      </td>
    `;

    tableBody.appendChild(row);
  });
}


async function addStudent(e) {
  e.preventDefault();

  const student = {
    name: name.value,
    age: Number(age.value),
    course: course.value,
    skills: skills.value.split(',').map(s => s.trim()),
    email: email.value,
    isEnrolled: isEnrolled.checked
  };

  await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(student)
  });

  form.reset();
  getStudents();
}


async function updateStudent(id) {
  const newCourse = prompt('Новий курс:');
  if (!newCourse) return;

  await fetch(`${API_URL}/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ course: newCourse })
  });

  getStudents();
}


async function deleteStudent(id) {
  if (!confirm('Видалити студента?')) return;

  await fetch(`${API_URL}/${id}`, {
    method: 'DELETE'
  });

  getStudents();
}


getBtn.addEventListener('click', getStudents);
form.addEventListener('submit', addStudent);
