// ============================================================
//                  GENERICS IN TYPESCRIPT
// ============================================================

// ---- What are Generics? ----
// - Generics let you create reusable components that work with ANY type
// - They maintain **type safety** — unlike "any" which loses type info
// - Think of <T> as a **placeholder** for a type that gets filled in later
// - Convention: T = Type, U = second type, K = Key, V = Value



// ============================================================
//  1. THE PROBLEM — Why Generics?
// ============================================================

// Using "any" → loses type information (TS can't help you after this)
function identity(x: any) {
    console.log(x);
    return x; // return type is "any" — TS doesn't know the actual type
}

identity(42); // TS thinks return type is "any", not "number"



// ============================================================
//  2. BASIC GENERIC FUNCTION
// ============================================================

// Using <T> → preserves type information
// T is a type variable — it captures whatever type you pass in
function identityGeneric<T>(x: T): T {
    console.log(x);
    return x; // return type matches input type exactly
}

// TypeScript INFERS the type automatically
identityGeneric(42);                          // T = number
identityGeneric('Hello');                     // T = string
identityGeneric({ name: 'Alice', age: 30 }); // T = { name: string; age: number }

// You can also EXPLICITLY specify the type
identityGeneric<number>(42);                  // explicitly T = number
identityGeneric<string>('Hello');             // explicitly T = string
identityGeneric([1, 2, 3, 4]);               // T = number[]



// ============================================================
//  3. GENERIC CONSTRAINT — extends keyword
// ============================================================

// ---- What is a Generic Constraint? ----
// - Sometimes you want <T> to only accept types with certain properties
// - Use "extends" to restrict what T can be
// - Example: T extends HasAge → T must have an "age" property

// Base interface — defines the minimum required property
interface HasAge {
    age: number;
}

// Person extends HasAge — has age + name
interface Person extends HasAge {
    name: string;
}

// Sample data
const person: HasAge[] = [
    { age: 30 },
    { age: 25 },
    { age: 40 }
];

const player: Person[] = [
    { name: 'Alice', age: 30 },
    { name: 'Bob', age: 25 },
    { name: 'Charlie', age: 40 }
];

// Generic function with constraint: T must have "age" property
// Works with ANY type that has age — Person, Player, or any other
function getOlder<T extends HasAge>(arr: T[]): T[] {
    return arr.sort((a, b) => b.age - a.age); // sort by age descending
}

console.log(getOlder(person)); // works — HasAge has "age" ✅
console.log(getOlder(player)); // works — Person has "age" ✅
// getOlder([{ name: 'Test' }]); // ❌ Error — no "age" property



// ============================================================
//  4. REAL-WORLD EXAMPLE — Generic Fetch Function
// ============================================================

// ---- Problem: ----
// When fetching data from an API, we don't know the type of response
// Without generics, the return type would be "any" — losing type safety

// ---- Solution: ----
// Use a generic <ResultType> so the caller decides what type the response is

// Define interfaces for different API responses
interface IUser {
    id: number;
    name: string;
}

interface IPost {
    id: number;
    title: string;
    description: string;
}

// Generic async function — ResultType is decided when you CALL the function
// Promise<ResultType> → the function returns a promise that resolves to ResultType
const fetchData = async <ResultType>(path: string): Promise<ResultType> => {

    const response = await fetch(`https://api.example.com/${path}`);
    const data = await response.json();

    return data; // TS treats this as ResultType
}

// Using the generic fetch function with different types
(async () => {

    // Passing <IUser[]> → TS knows userData is IUser[]
    const userData = await fetchData<IUser[]>('users/1');
    // userData[0].name; // ✅ autocomplete works — TS knows it's IUser

    // Passing <IPost[]> → TS knows postData is IPost[]
    const postData = await fetchData<IPost[]>('posts/1');
    // postData[0].title; // ✅ autocomplete works — TS knows it's IPost

})()



