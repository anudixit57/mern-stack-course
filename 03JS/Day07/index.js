// object
// key value
const user = {
    name: "Rohit",
    age: 20,
    emailId: "ad123@gmail.com",
    account: 3400,
    "home address": "dwarka"
}

/*console.log(user["name"]);
console.log(user["age"]);
console.log(typeof user);
console.log(user["home address"]);
// CRUD operation: create read update delete

console.log(user.age);

user.aadhar = 1234; //  way to insert a value in a user 
user.amount = 5000; // way to update a value in a user
delete user.emailId; // delete a value from the user

console.log(user);*/

const user2 = user; //reference copy
user2.age = 90;

console.log(user);

//Important

console.log(Object.keys(user)); // it creates an array and stores all keys and give output
//output is ['name','age','emailId','amount']

console.log(Object.values(user));
console.log(Object.entries(user));

for(let num in user){ // it also gives key values as output but not store in array like brackets,it appears same as given in input but not any commas. 
    console.log(num);
}

for(let keys in user){
    console.log(keys,user[keys]);
}

// user.keys user["name"] user["age"]

/*const name = user.name;
const age = user.age;
console.log(name,age);*/

// object to destructing karna
const{name:userName,age:userAge} = user;

const{name,age,account} = user;
console.log(name,age,account);

const arr = [10,20,40,90,11];
const[first,second]= arr;
console.log(userName,userAge);
console.log(first,second);


//for of loop array ke
const temnparr = Object.keys(user);
console.log(temnparr)
for(let keys of temnparr){
    console.log(keys);
}

for(let values of Object.values(user)){
    console.log(values);
}

//for(let values of Object.entries(user)){
//    console.log(values);
//}
/*[ 'name', 'Rohit' ]
[ 'age', 90 ]
[ 'emailId', 'ad123@gmail.com' ]
[ 'account', 3400 ]
[ 'home address', 'dwarka' ]*/

//for(let [keys,values] of Object.entries(user)){
//    console.log(keys,values);
//}

const user1 = {
    name: "Rohit",
    age: 20,
    emailId: "negi@gmail.com",
    amount: 3400,
    greeting: function(){
        console.log("Strike is coming soon on 18 october");
        //console.log(`strike is coming soon ${user.name}`); // another method if you print the value of name then use ${``}.
        console.log(`Strike is coming on 18 october ${this.name}`);
        return 20;
    }
}

const va = user1.greeting();
console.log(va);

/*const user3 = {
    name: "Rohit",
    age: 20,
    emailId: "negi@gmail.com",
    amount: 3400,
    address: {
        city: "kotdwar",
        state: "Uttarakhand"
    }
}

const user2 = {...user3};
user2.name = "Mohan";

console.log(user2);

// console.log(user3);
// console.log(user3.address);
// console.log(user3.address.city);*/

const user3 = {
    name:"Rohit",
    age:20,
    0: 100,
    2: "Mohan"
}
//console.log(user3.0); // it gives error because 0 is a no.
console.log(user3[0]); // 100 as a output
console.log(user3[2]); //Mohan

const arr1 = [10,20,30,40];

// {
// 0:10,
// 1:20,
// 2:30,
// 3:40
//}

