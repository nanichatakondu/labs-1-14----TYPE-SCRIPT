export function greetUser(name: string, title?: string) {
  if (title) {
    console.log(`Hello, ${title} ${name}!`)
  } else {
    console.log(`Hello, ${name}!`)
  }
}
