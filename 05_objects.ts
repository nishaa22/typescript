// Object typing allows you to define the structure (shape) of an object, including its properties and their types.

export { };


// inline object type
let user: { name: string, age: number } = {
    name: "nisha",
    age: 25
}

// optional property
let user1: { name: string, age?: number } = {
    name: "nisha"
}

// best practice

interface User {
    name: string,
    age: Number
}

let user2: User = {
    name: "nisha",
    age: 25
}

// array of objects
let user3: User[] = [
    { name: "Nisha", age: 23 },
    { name: "Rahul", age: 25 }
]

// readonly property
interface User4 {
    readonly id: number,
    name: string,
    age: number
}

let user4: User4 = {
    id: 1,
    name: "nisha",
    age: 25
}
// user4.id = 2 // error