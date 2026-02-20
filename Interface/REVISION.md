# 📘 TypeScript Interfaces — Quick Revision

---

## What is an Interface?

- Defines the **shape/structure** of an object
- Acts as a **contract** — any object using it must follow the rules
- Only exists at **compile time** (removed in `.js` output)
- Think: *"What properties and methods must this object have?"*

---

## 1. Basic Interface

```ts
interface Book {
    name: string;
    price: number;
}

const book: Book = {
    name: 'The Great Gatsby',
    price: 10.99
};
```

> If you miss a property or add a wrong type → **TypeScript throws an error**

---

## 2. Extending Interfaces (Inheritance)

- Use `extends` to inherit properties from another interface
- Child gets **all parent properties** + can add its own
- Follows **DRY principle** — no need to repeat same properties

```ts
interface Book {
    name: string;
    price: number;
}

interface Ebook extends Book {
    fileSize: number;    // + name, price from Book
}

interface AudioBook extends Ebook {
    duration: number;    // + name, price, fileSize from Ebook
}
```

**Inheritance Chain:** `Book` → `Ebook` → `AudioBook`

```ts
const audioBook: AudioBook = {
    name: 'The Great Gatsby',   // from Book
    price: 10.99,               // from Book
    fileSize: 2.5,              // from Ebook
    duration: 5                 // from AudioBook
};
```

---

## 3. Interface vs Type Alias

Both can define object shapes, but they differ:

| Feature | Interface | Type Alias |
|---------|-----------|------------|
| Object shape | ✅ Yes | ✅ Yes |
| Extend/Inherit | ✅ `extends` | ✅ `&` (intersection) |
| Declaration Merging | ✅ Yes | ❌ No |
| Union types | ❌ No | ✅ Yes |
| Primitive types | ❌ No | ✅ Yes |
| Tuple types | ❌ No | ✅ Yes |
| Use with `implements` | ✅ Yes | ✅ Yes |

### Declaration Merging (Interface only)

```ts
interface Person { name: string; }
interface Person { age: number; }
// ✅ Merged → Person has both name AND age

type Person = { name: string; }
type Person = { age: number; }  // ❌ Error — duplicate identifier
```

### Union Types (Type Alias only)

```ts
type Status = 'active' | 'inactive';   // ✅
type ID = string | number;             // ✅
// interface can't do this ❌
```

### Extending Syntax

```ts
// Interface → extends
interface Animal { name: string; }
interface Dog extends Animal { breed: string; }

// Type → & (intersection)
type Animal = { name: string; };
type Dog = Animal & { breed: string; };
```

---

## 4. Type Alias — Things Interface Can't Do

### Primitive Type

```ts
type ID = string | number;
```

### Union Type

```ts
type Status = 'active' | 'inactive';
```

### Tuple Type

```ts
type Point = [number, number];
```

### Complex Nested Type

```ts
type UserProfile = {
    name: string;
    age: number;
    contact: {
        email: string;
        phone: string;
    };
};
```

---

## When to Use Which?

| Situation | Use |
|-----------|-----|
| Defining object shapes | **Interface** (preferred) |
| Classes (`implements`) | **Interface** |
| Union / Literal types | **Type Alias** |
| Primitives / Tuples | **Type Alias** |
| Need declaration merging | **Interface** |
| Complex / computed types | **Type Alias** |

> **Rule of thumb:** Use `interface` for objects & classes, use `type` for everything else.

---

## Cheat Sheet

```ts
// Interface
interface User { name: string; age: number; }

// Extend interface
interface Admin extends User { role: string; }

// Type alias
type ID = string | number;

// Intersection (type's version of extends)
type Admin = User & { role: string; };

// Declaration merging (interface only)
interface Config { debug: boolean; }
interface Config { version: string; }
// Config = { debug: boolean; version: string; }
```
