export function lab14task3(): void {

  class Student {
    readonly id: number
    name: string

    constructor(id: number, name: string) {
      this.id = id
      this.name = name
    }
  }

  const st = new Student(1, "Nani")

  console.log("ID:", st.id)
  console.log("Name:", st.name)


}
