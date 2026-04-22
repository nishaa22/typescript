// Type assertion is a way to tell TypeScript the exact type of a value when it cannot infer it 
// correctly. It does not perform any runtime conversion and is mainly used with unknown data, 
// DOM elements, or API responses. However, it should be used carefully since it can bypass type 
// safety.

// Type assertion is used to override TypeScript’s inferred type when we have more knowledge about the value.

export { }

// type assertion in variable
const input: unknown = "Hello";
const value = input as string;
console.log(value.length); // ✅ Works



// type assertion in dom
const element = document.getElementById("name") as HTMLInputElement;
element.value = "Nisha";



// type assertion in json
type User = { name: string; age: number };
const user = JSON.parse('{"name":"Nisha","age":25}') as User;
console.log(user.name);