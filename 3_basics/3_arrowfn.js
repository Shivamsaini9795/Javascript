const user ={
    username: 'Shivam',
    price: 1000,

    welcomemessage: function(){
        console.log(`Hello ${this.username} welcome to our website `);
        //console.log(this);
    }
}
// user.welcomemessage()   
// user.username = 'Roshan' 
// user.welcomemessage()

//console.log(this) // this will point to the global object window in browser and global in nodejs

function chai(){
    console.log(this) // this will point to the global object window in browser and global in nodejs
}
//chai()

// const addTwo = (a,b) =>  a+b  //Implicit return
const addTwo = (a,b) => ( a+b ) 

console.log(addTwo(20,36))