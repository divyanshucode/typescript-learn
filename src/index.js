"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
console.log(Math.floor(11.2));
//normal type declaration
let numberOne = 2;
let stringOne = "Hello";
//dynamic type declaration
let greeting = "Hello";
console.log(greeting);
//not recommended as it reduces code readability and can cause issues
//any type
//it assign any type and disable type checking
let myVar = 42;
myVar = "Halo";
console.log(myVar);
//type annotation with object
//it allows you to specify the type of properties
let personTwo = {
    name: "Alice",
    age: 30,
    jobTitle: "Engineer",
    address: {
        street: "123 Main st",
        city: "Wonderland",
    },
};
//type annotation with function
//we can make functional parameter optional
function calculateAreaRectangle(lengthR, breadthR) {
    return lengthR * breadthR;
}
const lengthR = 5;
const breadthR = 10;
const area = calculateAreaRectangle(lengthR, breadthR);
console.log(`Area is : ${area}`);
//optional parameter
//optional parameter may or may not provided it works for both uses ?
//default paramter
//if not provided it sets default value
function greetOptional(name, salary = 10000, age) {
    if (age !== undefined) {
        console.log(`Hello, ${name}! You are ${age} years old and earn ${salary} $ per month.`);
    }
    else {
        console.log(`Hello, ${name}! You earn ${salary} $ per month.`);
    }
}
greetOptional("Alice"); //Hello, Alice! You earn 10000 $ per month.
greetOptional("Bob", 20000, 30); //Hello, Bob! You are 30 years old and earn 20000 $ per month.
//function with rest paramter and type annotation
function addAll(...nums) {
    let result = 0;
    for (let i = 0; i < nums.length; i++) {
        if (nums[i] !== undefined) {
            result += nums[i];
        }
    }
    return result;
}
// Example usage: addAll with only numbers
console.log(addAll(10, 20, 30, 100, 10.5)); //170.5
//arrow function
const addWithArrow = (num1, num2) => num1 + num2;
console.log(addWithArrow(10, 20)); //30
//anonoymous function or function expression
//for simple function do noy pollute global scope by not providing function name
const add = function (num1, num2) {
    return num1 + num2;
};
console.log(addWithArrow(10, 20)); //30
//void and never
//void
function greet(name) {
    console.log(`Hello, ${name}!`);
}
//never : use for functin that never occur or have infinite loop
function throwError(message) {
    throw new Error(message);
}
//union types : multiple types
let myVarUnion;
myVarUnion = "Hello";
console.log(myVarUnion); // Hello
myVarUnion = 42;
console.log(myVarUnion); // 42
//literal types specify exact value
let direction;
direction = "left"; // Valid
console.log(direction); // left
//nullable types  
let username = "Glicher";
let ageEx = null;
function greetUser(name) {
    if (name === null) {
        console.log("Hello, Guest!");
    }
    else {
        console.log(`Hello, ${name}!`);
    }
}
greetUser(username); // Hello, Glicher!
greetUser(null); // Hello, Guest!
let myName = "Glicher";
let myAge = 30;
const alice = {
    name: "Alice",
    age: 30,
    email: "alice@example.com"
};
const bob = {
    name: "Bob",
    age: 25
};
console.log(alice); // { name: 'Alice', age: 30, email: 'alice@example.com' }
console.log(bob); // { name: 'Bob', age: 25 }
const person = {
    name: "John Doe",
    age: 30,
    address: "123 Main St",
    phone: "555-1234"
};
//type annotation with array
let fruits = ["Apple", "Banana", "Cherry"];
for (let i = 0; i < fruits.length; i++) {
    console.log(`fruit: ${fruits[i].toUpperCase()}`);
}
//typr annotation with multidimensional array
let arrayOne = [1, 3, 2, 4, 5];
let arrayTwo = ["one", "three", "two", "four", "five"];
let arrayThree = [1, "two", 3, "four", 5];
//tuples : same as array but with fixed no of elements
let article = ["Hello World", 101];
article = ["hI DIV", 200];
console.log(article); //[ 'hI DIV', 200 ]
const [message, id] = article;
console.log(`Message: ${message}, ID: ${id}`); //Message: hI DIV, ID: 200
//enum : set of constant value allow you to create new data type
var Days;
(function (Days) {
    Days[Days["Sunday"] = 0] = "Sunday";
    Days[Days["Monday"] = 1] = "Monday";
    Days[Days["Tuesday"] = 2] = "Tuesday";
    Days[Days["Wednesday"] = 3] = "Wednesday";
    Days[Days["Thursday"] = 4] = "Thursday";
    Days[Days["Friday"] = 5] = "Friday";
    Days[Days["Saturday"] = 6] = "Saturday";
})(Days || (Days = {}));
const today = Days.Wednesday;
console.log(`Today is: ${Days[today]}`); //Today is: Wednesday
const John = {
    name: "John",
    age: 30
};
const Sarah = {
    name: "Sarah",
    age: 30,
    greet(message) {
        console.log(`${this.name} says: ${message}`);
    }
};
Sarah.greet("Amigo gracias"); //Sarah says: Amigo gracias
let userSettings = {
    theme: true,
    font: "Arial",
    sidebar: true,
    external: false
};
//while type cannot be extended
//interface with same name can be merged while type with same name will throw an error
//Typescript in classes
class Product {
    id;
    name;
    price;
    constructor(id, name, price) {
        this.id = id;
        this.name = name;
        this.price = price;
    }
    getProductInfo() {
        return `ID: ${this.id}, Name: ${this.name}, Price: $${this.price}`;
    }
}
const product1 = new Product(1, "Widget", 20.0);
console.log(product1.getProductInfo()); //ID: 1, Name: Widget, Price: $20
//generics : to create generic classes ,function ,method
function returnType(val) {
    return val;
}
const numValue = returnType(100);
console.log(`Number Value: ${numValue}`);
const strValue = returnType("abc");
console.log(`String Value: ${strValue}`);
const boolValue = returnType(true);
console.log(`boolean Value: ${boolValue}`);
const arrValue = returnType([1, 2, 3]);
console.log(`Array Value: ${arrValue}`);
//generic multiple types
function multipleType(valueOne, valueTwo) {
    return `The first value is ${valueOne} and Second Value is ${valueTwo}`;
}
console.log(multipleType("Ozil", 100)); //The first value is Ozil and Second Value is 100
//Generics Class
class User {
    value;
    constructor(value) {
        this.value = value;
    }
    show(msg) {
        console.log(`${msg} - ${this.value}`);
    }
}
let userOne = new User("Div");
console.log(userOne.value);
userOne.show("Good Morning"); //Good Morning - Div
let userTwo = new User(100);
console.log(userTwo.value);
userTwo.show("Good Night"); //Good Night - 100
class Collection {
    data = [];
    add(item) {
        this.data.push(item);
    }
}
let itemOne = new Collection();
itemOne.add({ itemType: "Book", title: "The Great Gatsby" });
itemOne.add({ itemType: "Book", title: "1984" });
console.log(itemOne);
//Collection {
//   data: [
//     { itemType: 'Book', title: 'The Great Gatsby' },
//     { itemType: 'Book', title: '1984' }
//   ]
// }
let itemTwo = new Collection();
itemTwo.add({ itemType: "Game", title: "The Legend of Zelda", price: 59.99 });
console.log(itemTwo);
//Collection {
//   data: [ { itemType: 'Game', title: 'The Legend of Zelda', price: 59.99 } ]
// }
//type assertion
//expected type definition
let data = "1000";
console.log(data.repeat(3));
//# sourceMappingURL=index.js.map