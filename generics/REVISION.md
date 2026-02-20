# 📘 TypeScript Generics — Quick Revision

---

## What are Generics?

- Generics let you create **reusable** components that work with **any type**
- They maintain **type safety** — unlike `any` which loses type info
- Think of `<T>` as a **placeholder** for a type that gets filled in later
- Convention: `T` = Type, `U` = second type, `K` = Key, `V` = Value

---

## 1. The Problem — Why Generics?

Using `any` loses type information:

```ts
function identity(x: any) {
    return x;  // return type is "any" — TS can't help you
}

let result = identity(42);
// result is "any" — TS doesn't know it's a number ❌
```

---

## 2. Basic Generic Function

Using `<T>` preserves the type:

```ts
function identityGeneric<T>(x: T): T {
    return x;  // return type matches input type exactly
}
```

### TypeScript can INFER the type automatically

```ts
identityGeneric(42);                           // T = number
identityGeneric('Hello');                      // T = string
identityGeneric({ name: 'Alice', age: 30 });  // T = { name: string; age: number }
```

### Or you can specify it EXPLICITLY

```ts
identityGeneric<number>(42);
identityGeneric<string>('Hello');
```

### How it works visually

```
identityGeneric<number>(42)
                ^^^^^^
                  T is replaced with "number"

function identityGeneric(x: number): number
```

---

## 3. Generic Constraint — `extends`

Sometimes you want `<T>` to only accept types that have certain properties.

### Problem

```ts
function getAge<T>(obj: T) {
    return obj.age;  // ❌ Error — TS doesn't know T has "age"
}
```

### Solution — use `extends` to constrain T

```ts
interface HasAge {
    age: number;
}

function getOlder<T extends HasAge>(arr: T[]): T[] {
    return arr.sort((a, b) => b.age - a.age);
}
```

> `T extends HasAge` means: T can be **any type**, as long as it has an `age: number` property

### Usage

```ts
interface Person extends HasAge {
    name: string;
}

const people: Person[] = [
    { name: 'Alice', age: 30 },
    { name: 'Bob', age: 25 },
    { name: 'Charlie', age: 40 }
];

getOlder(people);  // ✅ Works — Person has "age"

getOlder([{ name: 'Test' }]);  // ❌ Error — no "age" property
```

---

## Key Concepts Summary

| Concept | Syntax | Purpose |
|---------|--------|---------|
| **Basic Generic** | `<T>` | Placeholder for any type |
| **Explicit Type** | `func<number>(42)` | Manually specify the type |
| **Inferred Type** | `func(42)` | TS figures out T = number |
| **Constraint** | `<T extends Type>` | T must have certain properties |
| **Multiple Generics** | `<T, U>` | Two type placeholders |

---

## Cheat Sheet

```ts
// Basic generic function
function identity<T>(x: T): T { return x; }

// Generic with constraint
function getAge<T extends { age: number }>(obj: T): number {
    return obj.age;
}

// Multiple generics
function pair<T, U>(a: T, b: U): [T, U] {
    return [a, b];
}

// Generic with array
function first<T>(arr: T[]): T {
    return arr[0];
}

// Explicit vs Inferred
identity<string>('hello');  // explicit
identity('hello');          // inferred — same result
```

---

## `any` vs `<T>` — Why Generics Win

```ts
// WITH any — type is lost
function identity(x: any): any { return x; }
let a = identity('hello');  // a is "any" 😢

// WITH generic — type is preserved
function identity<T>(x: T): T { return x; }
let b = identity('hello');  // b is "string" 🎉
```

> **Rule:** If you're tempted to use `any`, try generics first!
