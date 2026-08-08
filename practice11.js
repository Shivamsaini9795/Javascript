 let DATA="secret information";
class User
{
    constructor(name,email)
    {
        this.name=name;
        this.email=email;
    }
    viewData()
    {
        console.log("data= ",DATA);
    }
}

class Admin extends User
{
    constructor(name,email)
        {
            super(name,email);
        }
    
    editData()
    {
        DATA="some new value";
    }
}

let student1=new User("Shivam","shivamsaini01364@gmail.com");
let student2=new User("Roshan","roshanyadav2963@gmail.com");
let student3=new User("Raj","Rajsingh3695@gmail.com");
let teacher1=new User("Dean","Dean@gmail.com");
let admin1  = new Admin("admin","Admincollege@gmail.com");
