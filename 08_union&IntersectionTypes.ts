// union types (|)
// a variable can be one of multiple types

export { };

let id: string | number

id = 10
id = "10"

console.log(id)

// intersection types (&)
// a variable can be all of the types

type Person = {
    name: string,
    age: number
}

type Employee = Person & {
    employeeId: number
}

let employee: Employee = {
    name: "nisha",
    age: 20,
    employeeId: 1
}

console.log(employee)