export function lab13task1(): void {

  class Student {
    name: string
    age: number

    constructor(name: string, age: number) {
      this.name = name
      this.age = age
    }
  }

  const st = new Student("Raju", 24)

  console.log("Student Name:", st.name)
  console.log("Student Age:", st.age)
}
