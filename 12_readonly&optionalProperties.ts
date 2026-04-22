// readonly properties

export { }

interface User {
    readonly id: number, //readonly property
    name: string,
    age?: number //optional property
}

let user: User = {
    id: 1,
    name: "nisha",
    age: 20
}
console.log(user)

// user.id = 2 // error

// optional properties
let user1: User = {
    id: 1,
    name: "nisha"
}
console.log(user1)