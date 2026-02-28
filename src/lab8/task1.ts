
export type Point = {
  x: number
  y: number
}

export function printPoint(pt: Point): void {
  console.log("Point X:", pt.x)
  console.log("Point Y:", pt.y)
}
