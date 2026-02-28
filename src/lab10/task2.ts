export function lab10task2(): void {
  console.log("Lab 10 - Task 2");

  interface Calculator {
    add(a: number, b: number): number;
    multiply(a: number, b: number): number;
  }

  const calc: Calculator = {
    add(a, b) {
      return a + b;
    },
    multiply(a, b) {
      return a * b;
    }
  };

  console.log("Add:", calc.add(5, 3));
  console.log("Multiply:", calc.multiply(5, 3));
}
