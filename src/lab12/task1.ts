export type Direction = "Up" | "Down" | "Left" | "Right"

export type Status = "PENDING" | "SUCCESS" | "FAILED"

export function printStatusOrDirection(
  value: Direction | Status
): void {
  console.log("Value:", value)
}

export function lab12task1(): void {
  const dir: Direction = "Up"
  const stat: Status = "SUCCESS"

  printStatusOrDirection(dir)
  printStatusOrDirection(stat)
}
