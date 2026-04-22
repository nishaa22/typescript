// Enums in TypeScript are used to define a set of named constants — 
// making your code more readable and less error-prone.


// numeric enums
enum Direction {
    Up,
    Down,
    Left,
    Right
}

let direction: Direction = Direction.Up
console.log(direction)


// string enums
enum Direction1 {
    Up = "UP",
    Down = "DOWN",
    Left = "LEFT",
    Right = "RIGHT"
}

let direction1: Direction1 = Direction1.Up
console.log(direction1)


// RBAC
enum Role {
    Admin = "ADMIN",
    User = "USER"
}

function access(role: Role) {
    if (role === Role.Admin) {
        return true
    }
    return false
}

console.log(access(Role.Admin))
console.log(access(Role.User))
