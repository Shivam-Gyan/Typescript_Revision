// ============================================================
//                  TYPESCRIPT BASICS - QUICK REVISION
// ============================================================


// ---- What is TypeScript? ----
// - TypeScript is used only in development phase
// - It helps to check types of variables, functions, and parameters
// - After compiling, it creates a .js file of same name [ app.ts -> app.js ]
// - Phases: 1. Development → 2. Compile → 3. Run .js in production



// ============================================================
//  1. BASIC DATA TYPES
// ============================================================

// 1.1 number
let num: number = 10;

// 1.2 string
let str: string = 'hello world';

// 1.3 boolean
let bool: boolean = true;

// 1.4 null & undefined types
let nothing: null = null;              // can only hold null
let notDefined: undefined = undefined; // can only hold undefined

// 1.5 array
let arrayNumber: number[] = [1, 2, 3, 4, 5];          // shorthand syntax
let arrayString: Array<string> = ['hello', 'world'];   // generic syntax
// both ways Array<datatype> and datatype[] are correct

// 1.6 union with arrays — array that holds multiple types
let mixedArray: (string | number)[] = [1, 'hello', 2, 'world'];

// 1.7 tuple — fixed-length array with specific types at each position
let tuple: [number, string] = [1, 'hello'];

// 1.8 enum — named constants
enum Color {
    Red = 1,
    Green = 3,
    Blue        // auto incremented → 4
}
console.log(Color.Red);   // 1
console.log(Color.Green); // 3
console.log(Color.Blue);  // 4

// 1.9 any — accepts any type (avoid when possible)
let data: any = 10;
data = 'hello world';
data = true;

// 1.10 unknown — safer alternative to any, must check type before using
let mysterious: unknown = 'could be anything';
// mysterious.toUpperCase(); // ❌ Error — can't use directly
if (typeof mysterious === 'string') {
    console.log(mysterious.toUpperCase()); // ✅ Works after type check
}

// 1.11 never — for functions that NEVER return (throws error or infinite loop)
function throwError(message: string): never {
    throw new Error(message);
}



// ============================================================
//  2. UNION & LITERAL TYPES
// ============================================================

// 2.1 Union type — variable can hold more than one type
let value: string | number = 10;
value = 'hello'; // ✅ both are valid

// 2.2 Literal type — variable can only hold specific values
let direction: 'left' | 'right' | 'up' | 'down' = 'left';
// direction = 'diagonal'; // ❌ Error — not one of the allowed values

// 2.3 const assertion — makes value deeply readonly & narrows to literal type
let coordinates = [10, 20] as const; // type becomes readonly [10, 20]
// coordinates[0] = 30; // ❌ Error — read-only



// ============================================================
//  3. FUNCTIONS
// ============================================================

// 3.1 function with return type
function add(num1: number, num2: number): number {
    return num1 + num2;
}

// 3.2 void return type — function returns nothing
function printName(name: string): void {
    console.log(name);
}

// 3.3 string return type
function printName2(name: string): string {
    return name;
}

// 3.4 function with parameter types
function multiply(num1: number, num2: number): number {
    return num1 * num2;
}

// 3.5 optional parameter — use ? (must come after required params)
function greet(name: string, greeting?: string): string {
    return `${greeting || 'Hello'}, ${name}!`;
}
console.log(greet('John'));           // "Hello, John!"
console.log(greet('John', 'Hi'));     // "Hi, John!"

// 3.6 default parameter — auto-used if no value is passed
function greetDefault(name: string, greeting: string = 'Hey'): string {
    return `${greeting}, ${name}!`;
}
console.log(greetDefault('Alice'));         // "Hey, Alice!"
console.log(greetDefault('Alice', 'Yo'));   // "Yo, Alice!"

// 3.7 rest parameters — accepts unlimited arguments as array
function sum(...nums: number[]): number {
    return nums.reduce((acc, item) => acc + item, 0);
}
console.log(sum(1, 2, 3, 4, 5)); // 15

// 3.8 arrow function with types
const subtract = (a: number, b: number): number => a - b;
console.log(subtract(10, 3)); // 7



// ============================================================
//  4. TYPE ALIASES & OBJECTS
// ============================================================

// 4.1 type alias — create a custom reusable type
type User = {
    name: string;
    age: number;
    role?: string;  // optional property (may or may not exist)
};

function userDetails(user: User): User {
    return { name: user.name, age: user.age, role: user.role };
}
console.log(userDetails({ name: 'John', age: 30 }));

// 4.2 inline object type — define type directly (without alias)
let employee: { name: string; salary: number } = {
    name: 'Jane',
    salary: 50000
};

// 4.3 readonly modifier — prevents property from being changed
type Config = {
    readonly apiUrl: string;
    readonly port: number;
};

let appConfig: Config = { apiUrl: 'https://api.example.com', port: 3000 };
// appConfig.apiUrl = 'new-url'; // ❌ Error — cannot reassign readonly property



// ============================================================
//  5. TYPE ASSERTION
// ============================================================

// Type assertion — tell TypeScript "I know the type better"
// Two syntaxes:

// 5.1 using "as" keyword (recommended)
let someValue: unknown = 'hello world';
let strLength: number = (someValue as string).length;

// 5.2 using angle-bracket syntax (not allowed in JSX/React)
let strLength2: number = (<string>someValue).length;

console.log(strLength, strLength2); // 11 11



// ============================================================
//  6. TYPE NARROWING
// ============================================================

// Type narrowing — TypeScript automatically narrows types inside checks

// 6.1 using typeof
function printValue(val: string | number): void {
    if (typeof val === 'string') {
        console.log(val.toUpperCase());  // TS knows val is string here
    } else {
        console.log(val.toFixed(2));     // TS knows val is number here
    }
}

// 6.2 using truthiness check
function printIfExists(val: string | null): void {
    if (val) {
        console.log(val.toUpperCase()); // TS knows val is string (not null)
    } else {
        console.log('No value provided');
    }
}

// 6.3 using "in" operator — check if property exists in object
type Dog = { bark: () => void };
type Cat = { meow: () => void };

function makeSound(animal: Dog | Cat): void {
    if ('bark' in animal) {
        animal.bark();  // TS knows it's Dog
    } else {
        animal.meow();  // TS knows it's Cat
    }
}






