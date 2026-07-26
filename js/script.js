let tasks = [];

function addTask() {

    const input = document.getElementById("taskInput");

    const taskText = input.value.trim();

    if(taskText === ""){

        alert("Please enter a task.");

        return;

    }

    tasks.push(taskText);

    input.value="";

    displayTasks();

}

function displayTasks(){

    const list = document.getElementById("taskList");

    list.innerHTML="";

    tasks.forEach(function(task,index){

        const div=document.createElement("div");

        div.className="task";

        div.innerHTML=`

        <span>${task}</span>

        <div>

        <button onclick="completeTask(this)">Complete</button>

        <button onclick="deleteTask(${index})">Delete</button>

        </div>

        `;

        list.appendChild(div);

    });

}

function deleteTask(index){

    tasks.splice(index,1);

    displayTasks();

}

function completeTask(button){

    const task=button.parentElement.parentElement;

    task.style.textDecoration="line-through";

    task.style.opacity="0.6";

} 
const form = document.getElementById("contactForm");

if(form){

form.addEventListener("submit",function(e){

e.preventDefault();

const name=document.getElementById("name").value.trim();

const email=document.getElementById("email").value.trim();

const phone=document.getElementById("phone").value.trim();

const message=document.getElementById("message").value.trim();

if(name===""||email===""||phone===""||message===""){

alert("Please complete all fields.");

return;

}

const emailPattern=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;

if(!emailPattern.test(email)){

alert("Please enter a valid email address.");

return;

}

const phonePattern=/^[0-9]+$/;

if(!phonePattern.test(phone)){

alert("Phone number must contain digits only.");

return;

}

alert("Message sent successfully!");

form.reset();

});

}