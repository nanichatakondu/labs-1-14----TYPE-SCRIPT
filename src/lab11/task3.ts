export function lab11task3(): void {
  console.log("Lab 11 - Task 3");

  interface Student {
    name: string;
    marks: number;
  }

  const students: Student[] = [
    { name: "Hari", marks: 90 },
    { name: "Ravi", marks: 85 },
    { name: "Sita", marks: 88 }
  ];

  students.forEach(s => {
    console.log(s.name, s.marks);
  });
}
