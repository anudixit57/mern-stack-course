// foreach, filter, reducer, map, set

const arr = [10,20,30,5,90,87];
let sum = 0;

arr.forEach((number,index,arr)=>{
    sum+=number;
    //console.log(number,index,arr);
})

console.log(sum);//242

// filter

const arr_1 = [10,20,30,5,90,87];

//true: select, false: not selected
const newarr_1 = arr_1.filter((number)=>number>25);
console.log(newarr_1); // [30,90,87]

const arr_2 = [10,20,30,5,90,87];
//true: seect,false: not selected
// const newArr = arr.filter((number)=> number>25);

//console.log(newArr);
// this = [10,20,30,5,90,87];

//const compare = (number)=> number>25;
//compare(20);

//arr_2.filtering = function(compare){
Array.prototype.filtering = function(compare){    

    const ans = [];
    for(let num of this){
        if(compare(num)){
            ans.push(num);
        }
    }
    return ans;
}

const newArr_2 = arr_2.filtering((num)=>num>25);
console.log(newArr_2);

const a = [80,30,15,31,42,70]
const answer = a.filtering((num)=>num>25);
console.log(answer);


const arr_3 = [10,20,30,5,90,87];
const newArr_3 = arr_3.map((num)=> num*2); // it modify an array and create a new array 
console.log(newArr_3);


 