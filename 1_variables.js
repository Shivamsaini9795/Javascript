const accountID= 772162
let email = "shivamsaini01364@gmail.com"
var password = "Shivam@123"
City ="Lucknow"
 
email="shivamsaini6013@gmail.com"
password="Shivam@1234"
City="Delhi"
let accountState;

/*prefer not to use var as it is function scoped and can lead to unexpected behavior. 
Use let or const instead for block scoping.*/  

console.log(accountID);
console.table([email, password, City, accountState]);