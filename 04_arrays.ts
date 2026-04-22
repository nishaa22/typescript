export { }; // This file now has its own separate scope 

// Arrays in TypeScript are typed collections, meaning you specify what type of values the array can hold.

// syntax 1: type[]
let numbers: number[] = [1, 2, 3, 4, 5]
numbers.push(50)
// numbers.push("nisha") // error


// syntax 2: Array<type> Generic style
let names: Array<string> = ["nisha", "nisha", "nisha"]
names.push("nisha")
// names.push(10) // error


// Array of objects
interface User {
    name: string,
    age: number
}

let users: User[] = [
    { name: "nisha", age: 23 },
    { name: "nisha", age: 23 },
    { name: "nisha", age: 23 }
]

users.push({ name: "nisha", age: 23 })
// users.push({ name: "nisha", age: "23" }) // error


let values: (number | string)[] = [1, "hello", 2];


