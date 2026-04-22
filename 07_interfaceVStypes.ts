// | Feature             | type               | interface       |
// | ------------------- | ------------------ | --------------- |
// | Use case            | Any type           | Object only     |
// | Extend              | `&` (intersection) | `extends`       |
// | Declaration merging | ❌ Not allowed      | ✅ Allowed       |
// | Flexibility         | ✅ More flexible    | ❌ Less flexible |
// | Union support       | ✅ Yes              | ❌ No            |


// use case
type ID = string
// interface ID = string  //error




// extend
type Person = {
    name: string,
    age: number
}

type Employee = Person & {
    employeeId: number
}

// interface Person {
//     name: string,
//     age: number
// }

// interface Employee extends Person {
//     employeeId: number
// }




// declaration merging
interface User {
    name: string
}

interface User {
    age: number
}

let user: User = {
    name: "nisha",
    age: 20
}

// type User {
//     name: string
// }

// type User {
//     age: number
// } //error



// union support
type Status = "pending" | "completed" | "failed"
// interface Status = "pending" | "completed" | "failed" //error
