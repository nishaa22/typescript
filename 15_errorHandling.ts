// error handling

export { }

async function fetchData(): Promise<string> {
    try {
        return "Hellooo"
    } catch (e) {
        // we are using type narrowing here: instanceof
        throw Error(e instanceof Error ? e.message : "Something went wrong")
    }
}

fetchData().then((res) => console.log(res)).catch((e) => console.log(e))