// 1. Function declaration
// 2. function expression
// 3. anonymous function
// 4. arrow function
// 5. callback function

//Declaring
function hello(){
    console.log("hello");
}

// with return value
function add(a, b){
    return a+b;
}

// anonymous function
() => {}

//function expression
const ADD=function(){
    console.log("Add function");
}

//Arrow function
const Add = (a, b,) => a+b;

// callback function - functions are passed as arguments to another function
function greet(name){
    console.log("Name :", name);
}

function processUser(callback){
    callback("Premchand");
}

processUser(greet);