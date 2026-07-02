//can't reassign
//can't redeclare in same scope
//global variables can be used inside the functions
//when a global variable is redeclared inside the function it is called overriding

const x=15;
function f(){
    const a=5;
    const x=100;
    console.log(`value of a (in Function) : ${a}, x = ${x}, y = ${y}`);
}
const y=30;
const a=10;
f();

console.log(`value of a (outside Function) : ${a}, ${x}`);
