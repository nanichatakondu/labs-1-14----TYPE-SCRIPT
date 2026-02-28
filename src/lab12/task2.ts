export function lab12task2(): void {
  let value: unknown = "Hello TypeScript"

  let str = value as string
  console.log(str.toUpperCase())

  const input = document.getElementById("username") as HTMLInputElement

  if (input) {
    input.value = "Hari"
    console.log("Input value:", input.value)
  }
}
