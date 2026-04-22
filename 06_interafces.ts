// an interface is used to define the structure (shape) of an object. It ensures that objects follow a specific format.

export { };

interface User {
    name: string,
    age: number
}

let user: User = {
    name: "nisha",
    age: 20
}

// optional properties
interface User1 {
    name: string,
    age?: number
}

let user1: User1 = {
    name: "nisha",
    age: 20
}
console.log(user1)

let user2: User1 = {
    name: "rahul"
}
console.log(user2)

// readonly property
interface User3 {
    readonly id: number,
    name: string,
    age: number
}

let user3: User3 = {
    id: 1,
    name: "nisha",
    age: 20
}
console.log(user3)

// user3.id = 2 // error