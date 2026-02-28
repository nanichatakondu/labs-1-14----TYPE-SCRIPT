export function lab10task1(): void {
  console.log("Lab 10 - Task 1");

  interface User {
    readonly id: number;
    name: string;
    age?: number;
  }

  const user: User = {
    id: 1,
    name: "Hari"
  };

  console.log(user.id);
  console.log(user.name);

}
