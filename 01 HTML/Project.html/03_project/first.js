/*function handleClick(){
    const element = document.getElementById("first");
    element.textContent = "Strike is coming";
}*/

/*const element = document.getElementById("first");
element.onclick = function handleClick(){
    element.textContent = "Strike is Coming";
    element.style.backgroundColor = "pink";
}

element.onclick = function handleClick(){
    element.textContent = "I am the best";
}*/

// we use this is a best method

/*const element = document.getElementById("first");
element.addEventListener('click',()=>{ // on click the given text is changes.
    Element.textContent = "Strike is Coming";
})*/

/*element.addEventListener('click',()=>{
    element.style.backgroundColor="green";
})*/

/*element.addEventListener('dblclick',()=>{ //on double click it changes. 
    element.textContent = "strike is Coming";
})*/

/*element.addEventListener('mouseenter',()=>{ 
    element.textContent = "strike is Coming";
})*/

/*const child1 = document.getElementById("child1"); // This is a call back function in which we pass the reference.
child1.addEventListener('click',()=>{
    child1.textContent = "I am clicked";
})*/

/*const parent = document.getElementById("parent");
console.log(parent.children);

for(let child of parent.children){
    console.log(child);
    child.addEventListener('click',()=>{
        child.textContent = "I am Clicked";
    })
}*/

/*const grandparent = document.getElementById("grandparent");
grandparent.addEventListener('click',(e)=>{
    console.log(e.target); // e.target point out the element who triggers. 
    console.log("grandparent is clicked");
},false)

const parent = document.getElementById("parent");
parent.addEventListener('click',(e)=>{
    //console.log(e);
    console.log("parent is clicked");
},false)

const child = document.getElementById("child");
child.addEventListener('click',(e)=>{
    //console.log(e);
    //e.stopPropagation();
    console.log("child is clicked");
},false)*/

// this true or false informs that capture phase is on or off.
// capture phase on hai: Top se down aaoge: us time pe event ko trigger kar diya jaayega.
// capture phase off hai: Event hai usko down to up(Bubbling phase bolte hai,tab trigger kiya jaayega)




