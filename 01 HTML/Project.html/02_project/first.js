/*const newElement = document.createElement("h2");
newElement.textContent = "Strike is coming";
//newElement.id = "second";

//console.log(newElement);

// select element
//const element = document.getElementById("first");
//element.after(newElement);

const newElement2 = document.createElement('h3');
newElement2.textContent = "Diwali aa rahgi hai";
//newElement2.id = "third";
// newElement2.className = "diwali";
// newElement2.className += " Holi";
/*newElement2.classList.add("diwali");
newElement2.classList.add("holi");
// newElement2.classList.remove("diwali");

//console.log(newElement2);

newElement2.style.backgroundColor = "brown";
newElement2.style.fontSize = "30px";
newElement2.setAttribute("hello","ji");



element.before(newElement2);
console.log(newElement2.getAttribute("hello"));

// before after

const list = document.createElement("li");
list.textContent = "Milk"
const list2 = document.createElement("li");
list2.textContent = "cake"
const list3 = document.createElement("li");
list3.textContent = "halwa"
const list4 = document.createElement("li");
list4.textContent = "paneer"





const unorderElement = document.getElementById("listing");
unorderElement.append(list);
unorderElement.append(list2);
//unorderElement.append(list,list2);
//unorderElement.append(list3);
unorderElement.prepend(list3); // top me aa jayega halwa

unorderElement.children[1].after[list4];*/


const arr = ["Milk","Halwa","paneer","tofu","Tea"];
const unorderElement = document.getElementById("listing");
const fragment = document.createDocumentFragment();

for(let food of arr){
    const list = document.createElement("li");
    list.textContent = food;
    fragment.append(list);
    
}
unorderElement.append(fragment);

const s1 = document.getElementById("first");
s1.remove();

const month  = document.getElementById("ten");
console.log(month.childNodes);

const lister = document.createElement("li");
lister.textContent  = "Help"; // <h2>Help</h2> this doesnot acts like a html tag.
lister.innerHTML  = "<h2>Help</h2>"; // this inner html h2 is acts like a html tag.
// inner html (we doesnot use because it is not safe .
// by mistake we put link as a comment in any social media then this link open in inner text 
// but if you comment as a link in insta and use text Content then
// it doesnot act as a html link it normally acts as a text.)
month.prepend(lister);

month.insertAdjacentElement("afterbegin",lister);