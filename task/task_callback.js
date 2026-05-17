function greetUser(name, callback) {
  console.log("Hello " + name);

  callback(); // calling the callback function
}

// Callback function
function sayBye() {
  console.log("Goodbye!");
}

// Passing callback
greetUser("Meena", sayBye);
