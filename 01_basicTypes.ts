// BASIC DATA TYPES IN TYPESCRIPT
// string, number, boolean, unknown, void, never, any



// let fname:string = 10 //error
// let fname:string = "nisha" //works


// let count:number = 10  //works
// let count:number = "nisha" //error


// let isActive:boolean = true //works
// let isActive:boolean = 10 //error
// let isActive:boolean = "nisha" //error


// let user:unknown = "nisha"
// let user:unknown = 10
// if(typeof user === "string"){
//     console.log(user.toUpperCase())
// }else{
//     console.log(user)
// }


// function sum(a:number, b:number):void{
//     console.log(a+b)
// }
// sum(2,3) //works
// sum("nisha", 10) //error


// function sum(a:number, b:number):number{
//     return a+b
// }
// let result = sum(2,3)
// console.log(result) //works


// let fname:any
// fname = "nisha" //works
// fname = 10 //works
// fname = true //works


// function infiniteLoop(): never {
//     while (true) { }
// }
// infiniteLoop()





// difference between any and unknown
// in any type, type checking is disabled and it will behave like a normal js however 
// unknown type is similar to any but safer. unknown forces us to narrow the type (using typeof, 
// instanceof, or type guards) before using it and performing operations accordingly

// example
let value: unknown = 10;

// value.toUpperCase(); // Error: Object is of type 'unknown'.

if (typeof value === "string") {
    console.log(value.toUpperCase()); // OK
}

// In contrast, 'any' bypasses type checking:
let anyValue: any = 10;
anyValue.toUpperCase(); // No error