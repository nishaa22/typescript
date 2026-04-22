// Generics allow us to create reusable and type-safe components
// that can work with different data types.

// they help maintain type consistency without losing flexibility
// commonly used in: functions, interfaces, APIs


// earliar function without generics
function handler(value: any): any {
    return value
}

handler(10)
handler("nisha")


// with generics
function handler1<T>(value: T): T {
    return value
}

handler1<number>(10)
handler1<string>("nisha")



// generic interface
interface Box<T> {
    value: T
}
const data: Box<number> = {
    value: 10
}
console.log(data)



// generic interface for API response
interface ApiResponse<T> {
    success: boolean,
    data: T,
    error: string
}

const response: ApiResponse<{ name: string, age: number }> = {
    success: true,
    data: { name: "nisha", age: 20 },
    error: ""
}
console.log(response)