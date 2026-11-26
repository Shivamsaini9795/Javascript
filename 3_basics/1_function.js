
function myname() {
    console.log("S");
    console.log("h");
    console.log("i");
    console.log("v");
    console.log("a");
    console.log("m")
}
//myname();

function addTwoNumbers(num1, num2) {
    //let result = num1 + num2;
    return num1 + num2;
}

addTwoNumbers(5, "6");
addTwoNumbers("6", 5);
addTwoNumbers(6, "a");

const Result = addTwoNumbers(5, 6);
//console.log(Result); //undefined

function loginUserMessage(username ) {
    if(!username) {
        return "Please enter a username";
    }
    return `${username} just logged in`;
}

//console.log(loginUserMessage("Shivam"));

function calculateCartPrice(val1,val2,...num1) {
    return num1;
}

console.log(calculateCartPrice(5, 10, 15,20));

const user = {
    username: "Shivam",
    price: 100
}

function handleObject(obj) {
    console.log(`Username is ${obj.username} and price is ${obj.price}`);

}

//handleObject(user);
handleObject({username: "Roshan", price: 200});

const  mynewArray = [1,2,3,4,5];
function resturnSecondValue(arr) {
    return arr[1];
}
console.log(resturnSecondValue(mynewArray));