// Array;

// let marks1 = 100;
// let marks2 = 50;
// let marks3 = 70;
// let marks4 = 80;

let marks = [100,50,70,80,90];
console.log(marks);
console.log(marks.length);

let arr = [100,30,"Rohit",true] // array stores multiple types of things like numbers,strings,etc
console.log(arr); // (Array values starts with 0(index) upto...)
console.log(arr[2]);
console.log(typeof arr);
arr[1] = 90; // because non-primitive datatypes like array,function are mutable
console.log(arr);

//push : Insert element at end

arr.push(90);
arr.push("smart");
arr.push("Strike is coming soon");
console.log(arr);

//pop operation: Delete element from end
arr.pop();
console.log(arr);

//starting add kar sakta hue,delete the element at first place
arr.unshift(10); // it adds the starting element 
arr.unshift(50);
console.log(arr);

//delete bhi kar sakta hai

arr.shift();
console.log(arr);


let arr1 = [10,30,50,90,11];

for(let i=0;i<arr1.length;i++){
    console.log(arr1[i]);
}

//for(let num of arr1){
//    console.log(num);
//}

let arr2 = [10,30,50,90,11];
let arr3 = arr2;

arr3.push(30);

console.log(arr2);
//object(non primitive): copy by reference hote hai
//primitive: copy by value

const arr4 = [10,20,30,40,50];
arr4[2] = 30;
console.log(arr4); // output is [10,20,30,40,50,60] const is used (it doesnot change the value)


const arr5 = [10,30,50,90,11];
const arr6 = arr5.slice(2,4);
console.log(arr5); //output is [50,90]
//console.log(arr5.splice(1,3)); // output is [30,50,90]
arr5.splice(1,3);
console.log(arr5);// output is [10,11] because 30,50,90 trim out from the array values

const arr_01 = [10,30,50,90,11];
const arr_02 = ["Rohit",11,true];
const arr_05 = ["hello","hii","Bonjour"];

//const arr_03 = [arr_01,arr_02,arr_05];
//console.log(arr_03);

//arr_01.push(arr_02);
//console.log(arr_01);

//const arr_03 = arr_01.concat(arr_02,arr_05);
//console.log(arr_03);

//spread operator

const arr_03 = [...arr_01,...arr_02,...arr_05];
console.log(arr_03);

const names = ["alice","Rohit","Mohit","Bob","Charlie","Bob"];
//console.log(names.toString());
//console.log(names.join("-"));
//console.log(names.lastIndexOf("Bob"));
//console.log(names.includes("Bob"));

//names.sort();
//names.reverse();
//console.log(names); // if comparison blw small letter and capital letter then sorting according to ASCII table

//const b = ["101","90","80","32","91"]; // output is ['101','32','80','90','91'] because in an
// in an array there is a combination of strings,numbers also etc so it compare or sort according to ASCII value

/*const a = [10,"Rohit","Mohan",true];
a.sort();
console.log(a);*/

/*const a = [10,40,31,71,5,11];
a.sort((a,b)=> a-b); // ascending order
a.sort((a,b)=> b-a); // descending order
console.log(a);*/

// 10,31,40
// a = 10
// b = 31

// -ve : pehle a aayega fr aayeag
// +ve : b aayeag fr a aayega

const arr01 = [10,30,50,[40,90,11],80];
console.log(arr01[4]); //output is 80
console.log(arr01[3][0]); //output is 40
console.log(arr01[3][2]); //output is 11

const arr_a = [10,30,50,[40,90,[10,20,30],11],80];
console.log(arr_a[3][2][1]); // output is 20
console.log(arr_a[3][2][0]); //output is 10

const c = arr_a.flat(); // output is [10,30,50,40,90,[10,20,30],11,80] it flat only one array
const d = arr_a.flat(2); // output is 10,30,50,40,90
                         //           10,20,30,11,80
//const d = arr_a.flat(infinity);

console.log(d);

const e = [10,309,"Rohit",9.3,true];
e.name = "Mohan";
console.log(e);


//In last we learn that why in python programming we doesnot tell array in python in python there is list


