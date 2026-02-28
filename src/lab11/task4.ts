export function lab11task4(): void {
  console.log("Lab 11 - Task 4");

  type PointType = {
    x: number;
    y: number;
  };

  interface PointInterface {
    x: number;
    y: number;
  }

  function printPoint(p: PointType | PointInterface): void {
    console.log("x =", p.x, "y =", p.y);
  }

  printPoint({ x: 10, y: 20 });
}
