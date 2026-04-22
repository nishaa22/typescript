// Functions in TypeScript allow you to define types for 
// parameters and return values, making your code safer and more predictable.

// parameter types and return type
function sum(a: number, b: number): number {
    return a + b;
}
// console.log(sum(10, 20)); // 30
// console.log(sum("hello", "world")); // Error: Arguments of type 'string' are not assignable to parameter of type 'number'.



// Optional parameters
function greetUserWithAge(name: string, age?: number): string {
    if (age) {
        return `Hello ${name}, age ${age}`;
    }
    return `Hello ${name}`;
}
let res1 = greetUserWithAge("nisha")
console.log(res1)



// default parameters
function greetUser(name: string, city: string = "Delhi"): string {
    return `Hello ${name} from ${city}`;
}




// ----------------------------------------------
// interface User {
//     name: string,
//     age?: number
// }

// function greetUser(name: string, age?: number): User {
//     console.log(`${name} ${age}`)
//     return { name: name, age: age }
// }

// let result = greetUser("nisha", 23)
// console.log(result)