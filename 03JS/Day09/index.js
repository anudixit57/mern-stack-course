// Execution phase
// Memory allocation
// a = 10
// b = 20
// addNUmber = fncode
// sumResult1 = undefined
// sumResult2 = undefined

// Execution phase

//console.log(a); // output is undefined
var a = 10;
var b = 20;
console.log(a);

function addNumber(num1,num2){
    var sum = num1+num2;
    return sum;
}

var sumResult1 = addNumber(a,b);
var sumResult2 = addNumber(4,5);
console.log(sumResult1,sumResult2);


// let const
// Memory allocation
// m = <uninitialized> (Temporal dead zone)
// n = <uninitialized> (Temporal dead zone)
// addNumber_1(variable) = <uninitialised> (Temporal dead zone)
// result = <uninitialised>(Temporal zone)
// Execution phase
// m = 10
// n = 20
// addNUmber_1 =(10,20)
// sum = 30

//console.log(m); // error
let m = 10;
const n = 20;
//console.log(m); // output is 10

//const result = addNumber(a,b);
//console.log(result); // error

const addNumber_1 = function(m1,m2){
    const sum = m1+m2;
    return sum;
}

const result = addNumber_1(m,n);
console.log(result); // output is 30
