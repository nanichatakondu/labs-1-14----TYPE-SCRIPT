export function lab13task2(): void {

  class Student {
    public name: string
    private rollNo: number

    constructor(name: string, rollNo: number) {
      this.name = name
      this.rollNo = rollNo
    }

    showRollNo() {
      console.log("Roll No:", this.rollNo)
    }
  }

  const st = new Student("Hari", 101)

  console.log("Name:", st.name)
  st.showRollNo()


}
