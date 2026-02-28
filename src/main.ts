import './style.css'

//  Lab 6 
import { calculateSquare } from './lab6/task1'
import { isEven } from './lab6/task2'

// Lab 7
import { greetUser } from './lab7/task1'
import { addNumbers } from './lab7/task2'

// Lab 8
import { printPoint } from './lab8/task1'

//Lab 9
import { move } from './lab9/task1'
import { formatValue } from './lab9/task2'

//  Lab 10
import { lab10task1 } from './lab10/task1'
import { lab10task2 } from './lab10/task2'

// Lab 11 
import { lab11task3 } from './lab11/task3'
import { lab11task4 } from './lab11/task4'

//  Lab 13
import { lab13task1 } from './lab13/task1'
import { lab13task2 } from './lab13/task2'

// Lab 14
import { lab14task3 } from './lab14/task3'
import { lab14task4 } from './lab14/task4'



// Lab 6
calculateSquare()
isEven()

// Lab 7
greetUser("Nani")
greetUser("Nani", "Mr")
console.log(addNumbers())

// Lab 8
printPoint({ x: 10, y: 20 })

// Lab 9
move("up")
formatValue("hello")

// Lab 10
lab10task1()
lab10task2()

// Lab 11
lab11task3()
lab11task4()

// Lab 13
lab13task1()
lab13task2()

// Lab 14
lab14task3()
lab14task4()

// UI message
document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
  <h2>TypeScript Labs Output</h2>
  <p>Open Console to see results</p>
`
