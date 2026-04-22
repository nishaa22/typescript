// Type Inference is a feature in TypeScript where the compiler automatically determines 
// the type of a variable or expression without you explicitly specifying it.

export { }

let fname = "nisha"
// typescript automatically infers this line as
// let fname:string = "nisha"


let count = 10
// ts infers it as number
// let count:number = 10


let numbers = [10, 20, 30]
// let numbers:number[] = [10,20,30]


function add(a: number, b: number) {
    return a + b;
}
// inferred return type: number


let user = {
    name: "Nisha",
    age: 25
};
// inferred as { name: string; age: number }

