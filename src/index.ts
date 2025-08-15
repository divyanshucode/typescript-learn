console.log(Math.floor(11.2))

//normal type declaration
let numberOne: number = 2;
let stringOne: string = "Hello";

//dynamic type declaration
let greeting = "Hello";
console.log(greeting);

//not recommended as it reduces code readability and can cause issues

//any type
//it assign any type and disable type checking
let myVar: any = 42;
myVar = "Halo"
console.log(myVar);

//type annotation with object
//it allows you to specify the type of properties

let personTwo: {
    name: string;
    age: number;
    jobTitle? : string;
    address : {
        street: string;
        city: string
    };
}={
    name: "Alice",
    age: 30,
    jobTitle: "Engineer",
    address: {
        street : "123 Main st",
        city: "Wonderland",
    },
}

//type annotation with function
//we can make functional parameter optional
function calculateAreaRectangle(lengthR: number, breadthR: number): number {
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

function greetOptional(name: string, salary: number = 10000, age?: number) {
    if (age !== undefined) {
        console.log(`Hello, ${name}! You are ${age} years old and earn ${salary} $ per month.`);
    } else {
        console.log(`Hello, ${name}! You earn ${salary} $ per month.`);
    }
}
greetOptional("Alice"); //Hello, Alice! You earn 10000 $ per month.
greetOptional("Bob", 20000, 30); //Hello, Bob! You are 30 years old and earn 20000 $ per month.

//function with rest paramter and type annotation

function addAll(...nums: number[]): number {
    let result: number = 0;
    for (let i = 0; i < nums.length; i++) {
        if (nums[i] !== undefined) {
            result += nums[i];
        }
    }
    return result;
}
// Example usage: addAll with only numbers
console.log(addAll(10, 20, 30, 100, 10.5));//170.5

//arrow function
const addWithArrow = ( num1 : number, num2 : number) : number => 
    num1 + num2;

console.log(addWithArrow(10,20));//30

//anonoymous function or function expression
//for simple function do noy pollute global scope by not providing function name
const add = function ( num1 : number, num2 : number) : number {
    return num1 + num2;
}
console.log(addWithArrow(10,20));//30

//void and never
//void
function greet(name: string): void{
    console.log(`Hello, ${name}!`);
}
//never : use for functin that never occur or have infinite loop
function throwError(message : string) : never{
    throw new Error(message);
}

//union types : multiple types

let myVarUnion: string | number;

myVarUnion = "Hello";
console.log(myVarUnion); // Hello

myVarUnion = 42;
console.log(myVarUnion); // 42

//literal types specify exact value
let direction: "left" | "right" | "up" | "down";
direction = "left"; // Valid
console.log(direction); // left

//nullable types  
let username: string | null = "Glicher";
let ageEx: number | null = null;

function greetUser(name : string | null){
    if(name === null) {
        console.log("Hello, Guest!");
    }else{
        console.log(`Hello, ${name}!`);
    }
}

greetUser(username);// Hello, Glicher!
greetUser(null); // Hello, Guest!

//type alias :
//we can define custom names for our types


type MyString = string;
let myName: MyString = "Glicher";
type MyStringOrNumber = string | number;
let myAge: MyStringOrNumber = 30;

type Employee={
    name : string;
    age : number;
    email? : string;
}

const alice: Employee = {
    name: "Alice",
    age: 30,
    email: "alice@example.com"
};

const bob: Employee = {
    name: "Bob",
    age: 25
};

console.log(alice); // { name: 'Alice', age: 30, email: 'alice@example.com' }
console.log(bob);   // { name: 'Bob', age: 25 }

//Intersection type : combine two type

type typeOne = {
   name : string;
   age : number;    
}
type typeTwo = {
    address : string;
    phone : string;
}

type combinedType = typeOne & typeTwo;

const person: combinedType = {
    name: "John Doe",
    age: 30,
    address: "123 Main St",
    phone: "555-1234"
};

//type annotation with array
let fruits: string[] = ["Apple", "Banana", "Cherry"];

for(let i = 0 ; i < fruits.length; i++) {
    console.log(`fruit: ${fruits[i].toUpperCase()}`);
}
//typr annotation with multidimensional array

let arrayOne: number[] = [1,3,2,4,5];
let arrayTwo: string[] = ["one", "three", "two", "four", "five"];
let arrayThree: (string | number)[] = [1, "two", 3, "four", 5];

//tuples : same as array but with fixed no of elements
let article: readonly [string, number] = ["Hello World", 101];

article=["hI DIV",200];
console.log(article);//[ 'hI DIV', 200 ]

const[message,id] = article;
console.log(`Message: ${message}, ID: ${id}`);//Message: hI DIV, ID: 200

//enum : set of constant value allow you to create new data type

enum Days{
    Sunday,
    Monday,
    Tuesday,
    Wednesday,
    Thursday,
    Friday,
    Saturday
}
const today: Days = Days.Wednesday;
console.log(`Today is: ${Days[today]}`);//Today is: Wednesday

//Interface : it like a way to define struct or object properties / structure
//Interface have a set of rule defined that will be followed by the object

interface PersonOne {
    name: string;
    age: number;

}

const John: PersonOne = {
    name : "John",
    age: 30
}

//interface can be also used in function and method
interface PersonTwo {
    name: string;
    age: number;
    greet(message : string): void;
}

const Sarah: PersonTwo = {
    name: "Sarah",
    age: 30,
    greet(message: string): void {
        console.log(`${this.name} says: ${message}`);
    }
}

Sarah.greet("Amigo gracias");//Sarah says: Amigo gracias

//Interface reopening
//adding new properties to existing interface

//home page setting declaration
interface Settings {
    readonly theme: boolean;
    font: string;
}

//Articles Page Interface Reopening
interface Settings{
    sidebar: boolean;
}

//Contact Page Interface Reopening
interface Settings{
    external: boolean;
}

let userSettings: Settings = {
    theme: true,
    font: "Arial",
    sidebar: true,
    external: false
};

//Interface vs type alias
//Interface can be extends by any other interface
interface ExtendedSettings extends Settings {
    notifications: boolean;
}

//while type cannot be extended
//interface with same name can be merged while type with same name will throw an error


//Typescript in classes
class Product {
    id: number;
    name: string;
    price: number;



constructor(id: number, name: string, price: number){
    this .id = id;
    this.name = name;
    this.price = price;
}

getProductInfo() : string{
    return `ID: ${this.id}, Name: ${this.name}, Price: $${this.price}`;


}
}

const product1 = new Product(1,"Widget",20.0);
console.log(product1.getProductInfo());//ID: 1, Name: Widget, Price: $20

//generics : to create generic classes ,function ,method
function returnType<T>(val : T): T{
    return val;
}

const numValue: number = returnType<number>(100);
console.log(`Number Value: ${numValue}`);
const strValue: string = returnType<string>("abc");
console.log(`String Value: ${strValue}`);
const boolValue: boolean = returnType<boolean>(true);
console.log(`boolean Value: ${boolValue}`);
const arrValue: number[] = returnType<number []>([1,2,3 ]);
console.log(`Array Value: ${arrValue}`);

//generic multiple types
function multipleType<T,S>(valueOne: T,valueTwo: S): string{
    return `The first value is ${valueOne} and Second Value is ${valueTwo}`;
}
console.log(multipleType<string , number>("Ozil",100));//The first value is Ozil and Second Value is 100

//Generics Class
class User<T = string> {
    constructor(public value: T){}

    show(msg: T): void{
        console.log(`${msg} - ${this.value}`)
    }
}

let userOne = new User<string>("Div");
console.log(userOne.value);
userOne.show("Good Morning");//Good Morning - Div

let userTwo = new User<string | number>(100);
console.log(userTwo.value)
userTwo.show("Good Night")//Good Night - 100

//Generics Interface

interface Book {
    itemType : string;
    title: string;
}
interface Game {
    itemType : string;
    title: string;
    price: number;
}

class Collection<T>{
    public data: T[] = [];
    add(item : T): void {
        this.data.push(item);
    }
}

let itemOne = new Collection<Book>();
itemOne.add({ itemType: "Book", title: "The Great Gatsby" });
itemOne.add({ itemType: "Book", title: "1984" });


console.log(itemOne);
//Collection {
//   data: [
//     { itemType: 'Book', title: 'The Great Gatsby' },
//     { itemType: 'Book', title: '1984' }
//   ]
// }

let itemTwo = new Collection<Game>();
itemTwo.add({ itemType: "Game", title: "The Legend of Zelda", price: 59.99 });
console.log(itemTwo);
//Collection {
//   data: [ { itemType: 'Game', title: 'The Legend of Zelda', price: 59.99 } ]
// }

//type assertion
//expected type definition
let data: any = "1000";
console.log((data as string).repeat(3));//100010001000