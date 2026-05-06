// class is template or blueprint in which can be used to create objects.
//Inheritance
class Person {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }
  intro(){
    console.log("My Name is "+ this.name);
    console.log("My Age is "+ this.age);
  }
}

class Student extends Person{
  constructor(name,age,total_marks){
    super(name,age)
    this.total_marks=total_marks;
  }
  showTotalMarks(){
    console.log("My Total Marks is " + this.total_marks)
  }
}
class Employee extends Person{
  constructor(name,age,salary){
    super(name,age)
    this.salary=salary;
  }
  showSalary(){
    console.log("My salary is "+ this.salary);
  }
}

const studObj = new Student('john',15,400);
studObj.intro();
studObj.showTotalMarks();

const empObj = new Employee('Alice', 21, 20000);
empObj.intro();
empObj.showSalary();



// const person1 = new Person('john', 20);
// person1.intro();
// const person2 = new Person('alice', 21);
// person2.intro();



// function person(id_val) {
//   let id = id_val;
//   console.log(id);
// }
// person(1);



//ENCAPSULATION
// to use in a private parts
class User{
  #passwords;
  constructor(uname,pwd){
    this.username = uname;
    this. #passwords = pwd;
  }
  validateCredentials(pwd){
    return this.#passwords == pwd;

  }
}

const user = new User("john","secret123"); //Registration
console.log(user.validateCredentials("secret123"));



//static
class UserLogin{
  static userCount = 0;

  constructor(){
    console.log("User Logged In");
  }
  static getUserCount(){
    this.userCount++;
    console.log(this.userCount);
  }
}

const user1 = new UserLogin();
UserLogin.getUserCount();
const user2 = new UserLogin();
UserLogin.getUserCount();
const user3 = new UserLogin();
UserLogin.getUserCount();