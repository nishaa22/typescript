
// 1. with types
// type Props = {
//   name: string;
//   age: number;
// };

// function User(props: Props) {
//   return <h1>{props.name} - {props.age}</h1>;
// }


// destructuring
// type Props = {
//   name: string;
//   age: number;
// };

// function User({ name, age }: Props) {
//   return <h1>{name} - {age}</h1>;
// }


// props with function
// type Props = {
//   onClick: () => void;
// };

// function Button({ onClick }: Props) {
//   return <button onClick={onClick}>Click</button>;
// }



// 2. useState typing

// inferred
// const [count, setCount] = useState(0);

// explicit types
// const [name, setName] = useState<string>("");

// union types
// const [user, setUser] = useState<string | null>(null);

// object state
// type User = {
//   name: string;
//   age: number;
// };
// const [user, setUser] = useState<User>({
//   name: "",
//   age: 0,
// });


// array state
// type User = {
//   name: string;
//   age: number;
// }
// const [user, setUser] = useState<User>({
//   name: "",
//   age: 0,
// });



// 3. Event typing

// input change
// const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//   console.log(e.target.value);
// };

// button event
// const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
//   console.log("Clicked");
// };

// form submit event
// const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
//   e.preventDefault();
// };






// all combined 
// import { useState } from "react";

// type Props = {
//     title: string;
// };

// function App({ title }: Props) {
//     const [name, setName] = useState<string>("");

//     const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//         setName(e.target.value);
//     };

//     return (
//         <div>
//             <h1>{title}</h1>
//             <input value={name} onChange={handleChange} />
//             <p>{name}</p>
//         </div>
//     );
// }

// export default App