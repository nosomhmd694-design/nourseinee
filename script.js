let list = document.getElementById("list");

function addTask(){

let input = document.getElementById("inputBox");

if(input.value === ""){

alert("Write a task");

return;

}

let li = document.createElement("li");

li.innerHTML = input.value + "<span class='delete'>❌</span>";

list.appendChild(li);

saveData();

input.value="";

}

list.addEventListener("click",function(e){

if(e.target.tagName === "LI"){

e.target.classList.toggle("completed");

saveData();

}

else if(e.target.className === "delete"){

e.target.parentElement.remove();

saveData();

}

});

function saveData(){

localStorage.setItem("data",list.innerHTML);

}

function showTask(){

list.innerHTML = localStorage.getItem("data");

}

showTask();
