// 👉 Type Narrowing means reducing a broad type into a more specific type

// let value: string | number;

// 👉 Initially: string | number
// 👉 After narrowing: either string OR number
// we make use of typeof, instanceof and in
export { }


// typeof
function printId(id: string | number) {
    if (typeof id === "string") {
        console.log(id.toUpperCase())
    } else {
        console.log(id.toFixed(2))
    }
}

printId(10)
printId("nisha")




// instanceof
class Dog {
    bark() {
        console.log("barking...");
    }
}

class Cat {
    meow() {
        console.log("meowing...");
    }
}

function handleAnimal(animal: Dog | Cat) {
    if (animal instanceof Dog) {
        animal.bark(); // ✅ Dog
    } else {
        animal.meow(); // ✅ Cat
    }
}

handleAnimal(new Dog())
handleAnimal(new Cat())







// in   
type User = { name: string };
type Admin = { name: string; role: string };

function handle(user: User | Admin) {
    if ("role" in user) {
        console.log(user.role); // ✅ Admin
    } else {
        console.log(user.name); // ✅ User
    }
}

handle({ name: "nisha" })
handle({ name: "nisha", role: "admin" })

