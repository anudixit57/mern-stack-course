// string
/*const str1 = "Anu";
const str2 = 'Anu Dixit';
const day = 18;

const str3 = 'Strike is coming on ${day}';*/

//const str = 'Hello coder Army'; 
//console.log(str3);

//console.log(str.length) // output 16 because space also counts
//console.log(str[1]);

//str[2] = "s"; // it is immutable therefore it doesnot change the value 
//console.log(str)

// upper case
//console.log(str.toUpperCase())
//console.log(str.toLowerCase())

/*const a = str.toUpperCase();
const b = str.toUpperCase();
console.log(b);*/

//const str = 'Hello coder Army coder';

//console.log(str.indexOf('cod')); // then output will be 6
// console.log(str.indexOf('cer')); // then output will be -1
//console.log(str.lastIndexOf('cod')); //then output is 17
//console.log(str.includes('cod')); // output is true

//slice
//console.log(str.slice(2,7)); //output is llo c
//console.log(str.slice(3)); // output is-- lo coder Army coder
//console.log(str.slice(-4)); // then output will be last 4 elements i.e oder
//console.log(str.slice(-5,-2)); // means -5 to -3 (-2 not included) prints i.e cod output is cod
//console.log(str.substring(2,5)); // then output is llo (2 not included)

/*const a = "Rohit";
const b = "Negi";
//const c = a+b;
const c = a+" "+b; // it gives space blw a and b i.e rohit Negi
console.log(c);

console.log(24+"Rohit");
console.log(24+"Rohit"+10);
console.log(24+30+"Rohit");*/ //then output will be 54Rohit

//console.log(str.replace("ode",'iam')); //then output will be Hello ciamr Army coder

//const user = " Rohit Negi ";
//console.log(user.trim());

//const names = "Rohit Mohit Suraj Rohan Anjali";
//console.log(names.split(" ")) //output is ['Rohit','Mohit','Suraj','Rohan','Anjali']
//console.log(names.split(",")) //output is ['Rohit Mohit Suraj Rohan Anjali']

//const now = new Date();

//console.log(now);
//console.log(now.toString());
//console.log(now.toISOString());
//console.log(now.toLocaleString());

//local time chal rha
/*console.log(now.getDay());//output is 4(it starts with 1(index) to ...)
console.log(now.getDate());// output is 20
console.log(now.getFullYear());// output is 2025
console.log(now.getMonth()); //output is 10 but it should be 11 because current month is 11 but month is start is with 0 index to...
console.log(now.getHours());
console.log(now.getSeconds());*/


//days: mon-tue(1based)
//month: 0 1

// year month date hour minute second millisecond
//const now = new Date(2025,10,20,11,38,16,125); // this 10(month)means its november
//console.log(now); // output is 2025-11-20T06:08:16.125z
//console.log(now.toString()); // output is thu Nov 20 2025 11:38:16 GMT+0530 (India Standard Time)

//const now = Date.now();
//console.log(now); // output is 1763619251325 is in milliseconds(1 seconds = 1000 milli seconds)

/*const now = Date.now();
const dates = new Date(1763619251325);
console.log(dates.toString());*/

//TimeStamp
const now = Date.now();
const dates = new Date(-12312312);
console.log(dates);

  





