//reassign
//redeclare but not in same scope



// function f1(){
//     //redeclareing x gives error
//     let x=10;
//     let x=20;
//     console.log(x);
// }
// 
//f1();  -> gives error


function f2(){
    let x=50;
    console.log(x);
}
//x is redeclared but in different scope
let x=55;
f2();