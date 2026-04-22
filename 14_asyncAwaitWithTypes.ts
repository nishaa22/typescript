export { }
// since we know, async function returns promises and its of type any.
// this is the way to write async await if we are not using any type, so we are using any
async function fetchData(): Promise<any> {
    try {
        // as we are giving the type any then we can return anything
        return {
            name: "nisha",
            age: 20
        }
        // return "hello"
    } catch (e) {
        throw Error(e instanceof Error ? e.message : "Something went wrong")
    }
}

fetchData().then((res) => console.log(res)).catch((e) => console.log(e))



// now we are using proper types instead of any
interface User {
    name: string,
    age: number
}

async function fetchData1(): Promise<User> {
    try {
        return {
            name: "nisha",
            age: 20
        }
    } catch (e) {
        throw Error(e instanceof Error ? e.message : "Something went wrong")
    }
}

fetchData1().then((res) => console.log(res)).catch((e) => console.log(e))


// for string type
async function fetchData2(): Promise<string> {
    try {
        return "hello"
    } catch (e) {
        throw Error(e instanceof Error ? e.message : "Something went wrong")
    }
}

fetchData2().then((res) => console.log(res)).catch((e) => console.log(e))


// for array of objects
interface User1 {
    name: string,
    age: number
}

async function fetchData3(): Promise<User1[]> {
    try {
        return [
            {
                name: "nisha",
                age: 20
            },
            {
                name: "rahul",
                age: 22
            }
        ]
    } catch (e) {
        throw Error(e instanceof Error ? e.message : "Something went wrong")
    }
}

fetchData3().then((res) => console.log(res)).catch((e) => console.log(e))


// for mixed types array
async function fetchData4(): Promise<(string | number | boolean)[]> {
    try {
        return [
            "hello",
            20,
            true,
            "rahul",
            23,
            45
        ]
    } catch (e) {
        throw Error(e instanceof Error ? e.message : "Something went wrong")
    }
}

fetchData4().then((res) => console.log(res)).catch((e) => console.log(e))
