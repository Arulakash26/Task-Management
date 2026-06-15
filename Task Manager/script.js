let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function login(){

    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;

    if(username === "admin" && password === "1234"){

        document.getElementById("loginPage").style.display = "none";
        document.getElementById("taskPage").style.display = "block";

        displayTasks();

    }else{
        alert("Invalid Login");
    }
}

function saveTasks(){
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function addTask(){

    let taskInput = document.getElementById("taskInput");

    if(taskInput.value.trim() === "") return;

    tasks.push({
        text: taskInput.value,
        completed:false
    });

    saveTasks();
    displayTasks();

    taskInput.value="";
}

function displayTasks(){

    let taskList = document.getElementById("taskList");

    taskList.innerHTML="";

    tasks.forEach((task,index)=>{

        let li=document.createElement("li");

        li.innerHTML=`
        <span class="${task.completed ? 'completed':''}">
        ${task.text}
        </span>

        <div>
            <button onclick="toggleTask(${index})">
            ${task.completed ? 'Undo':'Complete'}
            </button>

            <button onclick="editTask(${index})">
            Edit
            </button>

            <button onclick="deleteTask(${index})">
            Delete
            </button>
        </div>
        `;

        taskList.appendChild(li);
    });
}

function toggleTask(index){

    tasks[index].completed=!tasks[index].completed;

    saveTasks();
    displayTasks();
}

function editTask(index){

    let newTask=prompt("Edit Task",tasks[index].text);

    if(newTask){
        tasks[index].text=newTask;

        saveTasks();
        displayTasks();
    }
}

function deleteTask(index){

    tasks.splice(index,1);

    saveTasks();
    displayTasks();
}