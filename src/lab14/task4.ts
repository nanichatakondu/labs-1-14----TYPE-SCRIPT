export function lab14task4(): void {

  class Animal {
    name: string

    constructor(name: string) {
      this.name = name
    }

    makeSound() {
      console.log("Animal makes a sound")
    }
  }

  class Dog extends Animal {
    breed: string

    constructor(name: string, breed: string) {
      super(name)
      this.breed = breed
    }

    makeSound() {
      console.log("Woof! Woof!")
    }
  }

  const animal = new Animal("Generic Animal")
  animal.makeSound()

  const dog = new Dog("Tommy", "Labrador")
  dog.makeSound()
}
