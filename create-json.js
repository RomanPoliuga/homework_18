const fs = require('fs');

const data = {
  students: [
    {
      id: 1,
      name: "Ivan Petrenko",
      age: 15,
      course: "Web Development",
      skills: ["HTML", "CSS", "JavaScript"],
      email: "ivan.petrenko@example.com",
      isEnrolled: true
    },
    {
      id: 2,
      name: "Olha Kovalenko",
      age: 16,
      course: "Game Development",
      skills: ["C#", "Unity"],
      email: "olha.kovalenko@example.com",
      isEnrolled: true
    }
  ]
};

fs.writeFileSync(
  'students.json',
  JSON.stringify(data, null, 2),
  'utf-8'
);

console.log('students.json створено');
