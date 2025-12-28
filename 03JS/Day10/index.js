// scope and closure, HOF(higher order function)
// global_> Accessible to everyone
// functional -> accessible only to that function
// block level scope ->accessible only to that block

let a = 10;
const b = 20;


if(true){
    let d = 40;
    var e = 90;
    //console.log(b); // output is 20
    console.log(d); // output is 40
}
//console.log(d); // output is error block ke bhahar not access
console.log(e); // var is accessible outside the block


function greet(){
    //console.log(a); // output is 10
    let c = 30;
    var f = 80;
}

// console.log(c); // it gives error in output function ke bhahar not access
// console.log(f); // it doesnot accessible outside the function
greet();



let global = 30;

function greet_1(){
    let global = 40;

    function meet(){
        let global = 50;
        console.log(global); // output is 50
    }
    meet();
}

greet_1();



function createCounter(){

    let count = 0;
    function increment(){
        //console.log("I am increment function"); 
        count++;
        return count;
    }

    //increment();
    return increment;
}

//createCounter();
// therefore output is I am increment function

//console.log(count); // output: error because it cannot be accessible outside the function.
const counter = createCounter();
console.log(counter()); // output is 1
console.log(counter()); // output is 2
console.log(counter()); // output is 3
console.log(counter()); // output is 4
console.log(counter()); // output is 5



let user = {
    balance: 500,
    deposit: function(amount){
        if(typeof amount==="number" && amount>0){
        this.balance+=amount;
        return this.balance;
        //console.log(this); // output is { balance:500,deposit: [Function: deposit] }
        }
    }
}
console.log(user.deposit(200));// output is 700

//user.deposit(200);