// ============================================================
//                  INTERFACES IN TYPESCRIPT
// ============================================================
// Using the interface — object MUST match the shape
var book = {
    name: 'The Great Gatsby',
    price: 10.99
};
var ebook = {
    name: 'The Great Gatsby',
    price: 10.99,
    fileSize: 2.5 // extra property from Ebook
};
var audioBook = {
    name: 'The Great Gatsby',
    price: 10.99,
    fileSize: 2.5,
    duration: 5 // extra property from AudioBook
};
function getUserById(id) {
    if (typeof id === 'string') {
        console.log('Fetching user with string ID:', id);
    }
    else {
        console.log('Fetching user with numeric ID:', id);
    }
    return { id: id };
}
console.log(getUserById('abc123')); // Fetching user with string ID: abc123
console.log(getUserById(456));
console.log('Point:', [10, 20]); // Point: [10, 20]
