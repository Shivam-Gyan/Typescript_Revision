// ============================================================
//                  INTERFACES IN TYPESCRIPT
// ============================================================

// ---- What is an Interface? ----
// - An interface defines the **shape/structure** of an object
// - It tells TypeScript what properties and methods an object MUST have
// - Interfaces are only used at compile time (removed in .js output)
// - Think of it as a **contract** — any object using it must follow the rules


// ============================================================
//  1. BASIC INTERFACE
// ============================================================

// Defining an interface — specifies that any "Book" must have name & price
interface Book {
    name: string;
    price: number;
}

// Using the interface — object MUST match the shape
const book: Book = {
    name: 'The Great Gatsby',
    price: 10.99
}



// ============================================================
//  2. EXTENDING INTERFACES (Inheritance)
// ============================================================

// ---- What is extends? ----
// - An interface can INHERIT properties from another interface using "extends"
// - The child interface gets ALL parent properties + can add its own
// - Avoids repeating the same properties (DRY principle)

// Ebook extends Book → gets name & price automatically, adds fileSize
interface Ebook extends Book {
    fileSize: number;
}

const ebook: Ebook = {
    name: 'The Great Gatsby',
    price: 10.99,
    fileSize: 2.5       // extra property from Ebook
}


// AudioBook extends Ebook → gets name, price, fileSize + adds duration
// Chain: Book → Ebook → AudioBook (multi-level inheritance)
interface AudioBook extends Ebook {
    duration: number;
}

const audioBook: AudioBook = {
    name: 'The Great Gatsby',
    price: 10.99,
    fileSize: 2.5,
    duration: 5          // extra property from AudioBook
}



// ============================================================
//  3. INTERFACE vs TYPE ALIAS — Key Differences
// ============================================================

// ---- Both can define object shapes ----
//
// interface User { name: string; age: number; }
// type User = { name: string; age: number; }
//
// ---- But here's how they DIFFER: ----
//
// ┌──────────────────────────┬───────────────┬──────────────┐
// │ Feature                  │  Interface    │  Type Alias  │
// ├──────────────────────────┼───────────────┼──────────────┤
// │ Object shape             │ ✅ Yes        │ ✅ Yes       │
// │ Extend/Inherit           │ ✅ extends    │ ✅ & (inter- │
// │                          │               │    section)  │
// │ Declaration Merging      │ ✅ Yes        │ ❌ No        │
// │ Union types              │ ❌ No         │ ✅ Yes       │
// │ Primitive types          │ ❌ No         │ ✅ Yes       │
// │ Tuple types              │ ❌ No         │ ✅ Yes       │
// │ Use with implements      │ ✅ Yes        │ ✅ Yes       │
// └──────────────────────────┴───────────────┴──────────────┘
//
//
// 1. DECLARATION MERGING (only interface)
//    - You can define the same interface TWICE → TypeScript merges them
//
//    interface Person { name: string; }
//    interface Person { age: number; }
//    // Result: Person has both name AND age
//
//    type Person = { name: string; }
//    type Person = { age: number; }  // ❌ Error — duplicate identifier
//
//
// 2. UNION TYPES (only type alias)
//
//    type Status = 'active' | 'inactive';        // ✅ works with type
//    type ID = string | number;                   // ✅ works with type
//    // interface Status = 'active' | 'inactive'; // ❌ can't do this
//
//
// 3. EXTENDING SYNTAX
//
//    // Interface uses "extends"
//    interface Animal { name: string; }
//    interface Dog extends Animal { breed: string; }
//
//    // Type uses "&" (intersection)
//    type Animal = { name: string; }
//    type Dog = Animal & { breed: string; }
//
//
// ---- When to use which? ----
// → Use INTERFACE for objects & classes (preferred for object shapes)
// → Use TYPE ALIAS for unions, primitives, tuples, or complex types

// primitives type
type ID = string | number;

function getUserById(id: ID) {
    
    if(typeof id === 'string') {
        console.log('Fetching user with string ID:', id);
    }
    else {
        console.log('Fetching user with numeric ID:', id);
    }

    return { id };
}

console.log(getUserById('abc123')); // Fetching user with string ID: abc123
console.log(getUserById(456));


// union type
type Status = 'active' | 'inactive';

// tuple type
type Point = [number, number];

// assertion example also (as Point)
console.log('Point:', [10, 20] as Point); // Point: [10, 20] 

// complex type (object with nested properties)
type UserProfile = {
    name: string;
    age: number;
    contact: {
        email: string;
        phone: string;
    };
};




