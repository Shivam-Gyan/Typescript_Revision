# 📘 TypeScript Basics — Quick Revision

---

## What is TypeScript?

- Used only in **development phase** to check types
- After compiling → creates a `.js` file (`app.ts` → `app.js`)
- **Phases:** Development → Compile → Run `.js` in Production

---

## 1. Basic Data Types

| Type | Syntax | Example |
|------|--------|---------|
| **number** | `let x: number` | `let num: number = 10;` |
| **string** | `let x: string` | `let str: string = 'hello';` |
| **boolean** | `let x: boolean` | `let bool: boolean = true;` |
| **null** | `let x: null` | `let nothing: null = null;` |
| **undefined** | `let x: undefined` | `let notDefined: undefined = undefined;` |
| **any** | `let x: any` | `let data: any = 10;` — accepts anything (avoid!) |
| **unknown** | `let x: unknown` | safer `any` — must type-check before use |
| **never** | `: never` | function that never returns (throws / infinite loop) |

### Arrays

```ts
let nums: number[] = [1, 2, 3];           // shorthand ✅
let strs: Array<string> = ['a', 'b'];     // generic syntax ✅
let mixed: (string | number)[] = [1, 'a']; // union array
```

### Tuple — fixed length, specific types at each position

```ts
let tuple: [number, string] = [1, 'hello'];
```

### Enum — named constants

```ts
enum Color {
    Red = 1,
    Green = 3,
    Blue        // auto → 4
}
Color.Red;   // 1
Color.Blue;  // 4
```

### unknown vs any

```ts
let x: any = 'hello';
x.toUpperCase();        // ✅ no error (but risky!)

let y: unknown = 'hello';
// y.toUpperCase();     // ❌ Error
if (typeof y === 'string') {
    y.toUpperCase();    // ✅ Works after type check
}
```

### never

```ts
function throwError(msg: string): never {
    throw new Error(msg);
}
```

---

## 2. Union & Literal Types

### Union Type — variable holds more than one type

```ts
let value: string | number = 10;
value = 'hello';  // ✅ both valid
```

### Literal Type — only specific values allowed

```ts
let dir: 'left' | 'right' | 'up' | 'down' = 'left';
// dir = 'diagonal';  // ❌ Error
```

### const Assertion — deeply readonly + literal type

```ts
let coords = [10, 20] as const;  // type: readonly [10, 20]
// coords[0] = 30;  // ❌ Error — read-only
```

---

## 3. Functions

### Return Types

```ts
function add(a: number, b: number): number { return a + b; }    // returns number
function log(msg: string): void { console.log(msg); }           // returns nothing
```

### Optional Parameter — use `?`

```ts
function greet(name: string, greeting?: string): string {
    return `${greeting || 'Hello'}, ${name}!`;
}
greet('John');         // "Hello, John!"
greet('John', 'Hi');   // "Hi, John!"
```

### Default Parameter

```ts
function greet(name: string, greeting: string = 'Hey'): string {
    return `${greeting}, ${name}!`;
}
greet('Alice');        // "Hey, Alice!"
```

### Rest Parameters — unlimited args as array

```ts
function sum(...nums: number[]): number {
    return nums.reduce((acc, n) => acc + n, 0);
}
sum(1, 2, 3, 4, 5);  // 15
```

### Arrow Function with Types

```ts
const subtract = (a: number, b: number): number => a - b;
```

---

## 4. Type Aliases & Objects

### Type Alias — reusable custom type

```ts
type User = {
    name: string;
    age: number;
    role?: string;   // optional property
};

function userDetails(user: User): User {
    return { name: user.name, age: user.age, role: user.role };
}
```

### Inline Object Type

```ts
let employee: { name: string; salary: number } = {
    name: 'Jane',
    salary: 50000
};
```

### readonly Modifier — prevents reassignment

```ts
type Config = {
    readonly apiUrl: string;
    readonly port: number;
};

let config: Config = { apiUrl: 'https://api.com', port: 3000 };
// config.apiUrl = 'new';  // ❌ Error
```

---

## 5. Type Assertion

> Tell TypeScript: *"I know the type better than you"*

```ts
// ✅ using "as" keyword (recommended)
let val: unknown = 'hello';
let len: number = (val as string).length;

// ✅ using angle-bracket (not allowed in JSX/React)
let len2: number = (<string>val).length;
```

---

## 6. Type Narrowing

> TypeScript **automatically narrows** types inside conditional checks

### typeof

```ts
function print(val: string | number): void {
    if (typeof val === 'string') {
        val.toUpperCase();   // TS knows → string
    } else {
        val.toFixed(2);      // TS knows → number
    }
}
```

### Truthiness Check

```ts
function print(val: string | null): void {
    if (val) {
        val.toUpperCase();   // TS knows → string (not null)
    }
}
```

### "in" Operator — check if property exists

```ts
type Dog = { bark: () => void };
type Cat = { meow: () => void };

function makeSound(animal: Dog | Cat): void {
    if ('bark' in animal) {
        animal.bark();   // TS knows → Dog
    } else {
        animal.meow();   // TS knows → Cat
    }
}
```

---

## Cheat Sheet — One Liner Each

| Concept | One-Liner |
|---------|-----------|
| **number** | `let x: number = 10;` |
| **string** | `let x: string = 'hi';` |
| **boolean** | `let x: boolean = true;` |
| **array** | `let x: number[] = [1,2];` |
| **tuple** | `let x: [number, string] = [1, 'a'];` |
| **enum** | `enum Dir { Up, Down }` |
| **any** | `let x: any = 10;` — avoid! |
| **unknown** | `let x: unknown = 10;` — must check type |
| **never** | `function fail(): never { throw Error(); }` |
| **union** | `let x: string \| number = 10;` |
| **literal** | `let x: 'a' \| 'b' = 'a';` |
| **as const** | `let x = [1,2] as const;` |
| **optional param** | `function f(x?: string) {}` |
| **default param** | `function f(x: string = 'hi') {}` |
| **rest param** | `function f(...x: number[]) {}` |
| **arrow fn** | `const f = (a: number): number => a;` |
| **type alias** | `type T = { name: string };` |
| **readonly** | `readonly name: string;` |
| **as assertion** | `(val as string).length;` |
| **typeof narrow** | `if (typeof x === 'string') {}` |
| **in narrow** | `if ('key' in obj) {}` |

---

> **Next Steps:** Interfaces, Generics, Classes, Utility Types, Modules, Decorators
