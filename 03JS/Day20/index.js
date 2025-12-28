// async await
// async function always return a promise 

//async function greet(){
    //return "Rohit";

    //return new Promise((resolve,reject)=>{
    //    reject("Rohit");
    //})
//}

/*const response = greet();
//console.log(response);
response.then((data)=>console.log(data))
.catch((error)=>{
    console.log("Error:",error);
})*/

/*async function github(){
    const response = await fetch("https://api.github.com/users");
    const data = await response.json();
    console.log(data);
}

const parent = document.getElementById("first");

for(let user of data){
    document.createElement("div");
    element.classList.add("user");

    const img = document.createElement('img');
    Image.src = user.avatar_url;

    const userName = document.createElement('h2');
    userName.textContent = user.login;

    const anchor = document.createElement('a');
    anchor.href = user.html_url;
    anchor.textContent = "visit profile";

    element.append(Image,userName,anchor);
    parent.append(element);


}

github();*/

/*async function github() {
  const response = await fetch("https://api.github.com/users?per_page=30");
  const data = await response.json();

  const parent = document.getElementById("first");

  for (let user of data) {
    const element = document.createElement("div");
    element.classList.add("user");

    const img = document.createElement("img");
    img.src = user.avatar_url;

    const userName = document.createElement("h2");
    userName.textContent = user.login;

    const anchor = document.createElement("a");
    anchor.href = user.html_url;
    anchor.textContent = "Visit profile";
    anchor.target = "_blank";

    element.append(img, userName, anchor);
    parent.append(element);
  }
}*/

async function getGithubUsers() {
  const response = await fetch("https://api.github.com/users?per_page=30");
  const users = await response.json();

  users.forEach(user => {
    console.log(user.html_url);
  });
}

getGithubUsers();













