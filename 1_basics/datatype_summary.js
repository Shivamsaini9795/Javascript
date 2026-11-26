//  Primitive

//  7 types : String, Number, Boolean, null, undefined, Symbol, BigInt

const score = 100
const scoreValue = 100.3

const isLoggedIn = false
const outsideTemp = null
let userEmail;

const id = Symbol('123')
const anotherId = Symbol('123')

console.log(id === anotherId);

// const bigNumber = 3456543576654356754n



// Reference (Non primitive)

// Array, Objects, Functions

const heros = ["shaktiman", "naagraj", "doga"];
let myObj = {
    name: "hitesh",
    age: 22,
}

const myFunction = function(){
    console.log("Hello world");
}

console.log(typeof anotherId);

// https://262.ecma-international.org/5.1/#sec-11.4.3


//++++++++++++++++++++++++++++++++++++++++++++++++++++++

//Stack(primitive) and Heap(Non-primitive) Memory

let myName = "Shivam"
let anotherName = myName
anotherName = "Kumar"


console.log({myName, anotherName});

let userOne = {
    email: "shivamsaini01364@gmail.com",
    userId: "shiva@ybl"
}

console.log({userOne: userOne.email});

let userTwo = userOne
userTwo.email = "shivamsaini6013@gmail.com"

console.log({userTwo: userTwo.email});
