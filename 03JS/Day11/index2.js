// set- its a collection of items where duplicates are impossible.you.
// for example - Think of it like a members-only club.you can add a person to the member List,but you cant add the same person twice.The Set automatically handles this for 

const arr = [10,20,30,10,25,15,10,20];
console.log(arr);

const S1 = new Set(arr);
S1.add(11);// in this way you can add a number(number should be unique).
console.log(S1); // output is set(5) {10,20,30,25,15,11}

console.log(S1.has(23)); // output is false
// has is used (it checks number or any other items is present or not then returns true or false.)
console.log(S1.has(11));  // output is true

S1.delete(10);
console.log(S1); // output is {20,30,25,15,11}
console.log(S1.size); // output is 5
//S1.clear(); // it clears all the values 
//console.log(S1); // output is set(0) {}

// Set is used to delete the duplicate or repeated value from an array.
const email = ["re@gm","ra@gm","ma@gm","me@gm"];
const S2 = new Set(email);
console.log(S2);// set(4) {'re@gm','ra@gm','ma@gm','me@gm'}

const email_1 = ["re@gm","ra@gm","ma@gm","me@gm"];
const S3 = new Set(email_1);
for(let num of S3){
    console.log(num);

}

// map;
const m1 = new Map([
    //[key,value],
    ["Rohit",40],
    [2,"Rohit"],
    [true,11],
    [[10,30,11],"Mohit"]
]);
console.log(m1);
m1.set({name:"Manish",age:20},false);
console.log(m1);
console.log(m1.has("Rohit"));// output is true
console.log(m1.get("Rohit"));// output is 40
console.log(m1.size); // output is 5

for(let [keys,value] of m1){
    console.log(keys,value);
}

