// function

function greeting(){
    console.log("hello coder Army,Strike is coming on 18 october");
    return 10;

}

function addNumber(num1,num2,num3=0,num4=0){
    const sum = num1+num2+num3+num4;
    console.log(sum);
}

greeting();
addNumber(3,4);      //7
addNumber(6,7);      //13
//addNumber(6,7,8);  // output is 13(6+7) because only num1,num2 is given.so add num3.
addNumber(6,7,8);    // output 21
addNumber(6,7,8,9);  //30

//console.log(greeting()); // output is hello coder Army,strike is coming on 18 october with undefined
//it gives undefined also because there is no return any value is given .

console.log(greeting()); // output is hello coder Army,Strike is coming on 18 october 10(i.e return type).


// rest operator
function addNumber(...num){ // it creates an array
    let sum=0;
    for(let n of num){
        sum+=n;

    }
    console.log(sum);
}

addNumber(6,7);
addNumber(6,7,8);
addNumber(6,7,8,9);
addNumber(7,8,12,12,11,12,41,12)

const arr = [10,20,30,40,50];
const arr2 = [30,70,90,10];

const [first,second, ...num] = arr;
console.log(first,second,num); //output is 10 20 [30,40,50]

const ans = [...arr,...arr2];
console.log(ans); // output is 10,20,30,40,50 and 30,70,90,10 
// therefore spread operator is used to open an array


// function expression

const addNumber1 = function(num1,num2){
    return num1+num2;
}

console.log(addNumber1(3,4)); // output is 7

//arrow function
// ()=>{
// }

const addNumber2 = (num1,num2)=>{
    return num1+num2;
}

console.log(addNumber2(3,4));

let arr_1 = [10,11,19,7,50];

arr_1.sort((a,b)=>a-b);
console.log(arr_1); // output is 7,10,11,19,50


const addNumber3 = (num1,num2) => num1+num2;

//const squareNumber = num => num*num (if we have simply single parameter,no need of this ().

const squareNumber = (num) =>num*num;
console.log(squareNumber(6)); //36

const greeting1 = ()=> {
    let user = {
        name:"Rohit",
        age:20,
    }
    return user;
}
console.log(greeting1()); // output is {name:'Rohit',age:20}

const greeting2 = ()=> ({name:"Rohit",age:20});
console.log(greeting2()); // output is {name:'Rohit',age:20}


// IIFE

(function greeting3(){
    console.log("Hello ji"); // output is Hello ji
})(); 

(()=>{
    console.log("hi"); // output is hi
})();

//

/*function greet(){
    console.log("Hello ji,kaise ho")
}

function meet(){
    console.log("I am going to meet someone");
}

meet(); // I am going to meet someone
greet(); // Hello ji,kaise ho

meet(greet()); //Hello ji,kaise ho
               //I am going to meet someone
*/

function greet(){
    console.log("Hello ji,kaise ho")
}

function meet(callback){
    console.log("I am going to meet someone");
    callback();
}

meet(greet);            
// output is I am going to meet someone
// Hello ji,Kaise ho

function zomatoOrderPlaced(){
    console.log("We have started preparing your food");
}

function payment(amount){
    console.log(`${amount} payment has initialized`)
    console.log("payment is received");
    zomatoOrderPlaced();
}

// GST: Government 
// Rider ko kitna payment dena
// company ko kitna








