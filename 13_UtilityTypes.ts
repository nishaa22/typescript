// utility types - Partial<T>, Required<T>, Pick<T, K>, Omit<T, K>, Record<K, T>
// We use utility types to reuse, transform, and simplify existing types instead of rewriting them.


export { }

// partial<T> - makes all properties of a type optional
interface User {
    name: string,
    age: number
}

type PartialUser = Partial<User>

let user: PartialUser = {
    name: "nisha"
}
console.log(user)


// required<T> - makes all properties of a type required
interface User1 {
    name?: string,
    age?: number
}

type RequiredUser = Required<User1>

let user1: RequiredUser = {
    name: "nisha",
    age: 20
}
console.log(user1)


// pick<T, K> - picks specific properties from a type
interface User2 {
    name: string,
    age: number,
    email: string
}

type PickUser = Pick<User2, "name" | "age">

let user2: PickUser = {
    name: "nisha",
    age: 20
}
console.log(user2)


// omit<T, K> - omits specific properties from a type
interface User3 {
    name: string,
    age: number,
    email: string
}

type OmitUser = Omit<User3, "email">

let user3: OmitUser = {
    name: "nisha",
    age: 20
}
console.log(user3)


// record<T, K> - creates a new type with keys of type T and values of type K
// interface Roles {
//     admin: string,
//     user: string,
//     guest: string
// }

type Access = Record<"admin" | "user" | "guest", string>

let access: Access = {
    admin: "allowed",
    user: "allowed",
    guest: "not allowed"
}
console.log(access)