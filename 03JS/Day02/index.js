// variable ko kaise banate hai

/*let name ="Ram";
let age=40;
//let age=50; let doesnot declare same variables in two and more different times

age = 30; 

console.log(name,age);

const account = 1234;  // const means a value is assigned firstly then we doesnot change this value again
//account=23;

console.log(account);*/

//old method
/*var a = 10;
var a = 20;*/

/*if(true){
    var a = 20;
}

function fun{
    var c = 20;
}

var b = 30;
console.log(c);*/

//data types

//primitive data type
//number,string,boolean,undefined,null,bigint,symbol

//number
/*let a = 10;
let b = 2.36;
//console.log(a,b);
console.log(typeof a);*/

//string
/*let c = "strike is coming";
let d = "Anjali";
console.log(c,d);*/

//boolean
/*let login = true;
let f = false;
console.log(login,f);*/

//undefined
/*let user;
//const p = 10;
console.log(typeof user);*/

//bigint
/*let num = 23228347848932898n;
//console.log(typeof num);
console.log(num);*/

//null
/*let weather = null;
console.log(typeof weather);*/

//let weather = current_weather("Dwarka")
// 25
// null
// undefined

//symbol
/*const id1 = symbol("id");
const id2 = symbol("id");
console.log(id2==id1);*/

//non primitive data type
//array,object,function

// let arr = [10,21,11,"Ram",true];
// console.log(arr);

//rohit 12312 18 gen

/*let user = {
    name:"Rohit",
    account:12312,
    age:18,
    category:'gen'
}
console.log(typeof user);*/

/*let s = function add(){
    console.log("Hello");
}

//console.log(s);
s();*/

// primitive data type is immutable
let a = 10;
let b = a;

b = 20;
console.log(a,b);

/*let str = "Rohit";
str = "Mohan";
console.log(str);*/

// Non primitive data type mutable
/*let arr = [10,20,30,40];

arr.push[90];
arr[0] = 70;
console.log(arr);*/

/*let obj = {
    name:"Mohan",
    age:19
}

obj.name = "Rohan";
console.log(obj);*/
 
let s= function add(){
    console.log("hello");
}
s();
console.log(typeof s);