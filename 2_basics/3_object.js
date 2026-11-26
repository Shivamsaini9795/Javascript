
//Object literls
const mysym = Symbol('my identifier');

const person = {
    "full name": 'Shivam Saini',
    name: 'Shivam',
    [mysym]: 'my identifier11',
    age: 23,
    location: 'Lucknow',
    email: 'shivamsaini01364@gmail.com',
    isLoggedIn: false,
    lastLoginDay: ['Monday', 'Tuesday']
    
}

console.log(person.name);
console.log(person['name']);
console.log(person['full name']);
console.log(person[mysym]);
person.email = 'shivamsaini6013@gmail.com';
console.log(person.email);
//Object.freeze(person);
console.log(person);

person.greeting=function(){
    console.log("Hello Person user");
}
person.greetingTwo=function(){
    console.log(`Hello ,${this.name}`);
}

console.log(person.greeting());  
console.log(person.greetingTwo());  