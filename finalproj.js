let tasks = [];
let nextId = 1;

const form = document.getElementById("taskForm");

form.addEventListener("submit", addTask);

function addTask(event) {

    event.preventDefault();

    const taskName = document.getElementById("taskName").value.trim();

    if(taskName === ""){
        alert("Please enter a task name.");
        return;
    }

    const task = {

        id: nextId++,
        name: taskName,
        priority: document.getElementById("priority").value,
        isImportant: document.getElementById("important").checked,
        isCompleted: document.getElementById("completed").checked,
        date: new Date().toLocaleDateString()

    };

    tasks.push(task);

    console.log(JSON.stringify(tasks));

    form.reset();

    displayTasks();

}

function displayTasks(){

    const taskManager = document.getElementById("taskmanager");

    taskManager.innerHTML = "";

    tasks.forEach(task => {

        let style = "";

        if(task.isImportant){
            style += "color:red;";
        }

        if(task.isCompleted){
            style += "text-decoration:line-through;";
        }

        taskManager.innerHTML += `

        <div class="task priority-${task.priority.toLowerCase()}">

            <h3 style="${style}">
                ${task.name}
            </h3>

            <p><strong>Priority:</strong> ${task.priority}</p>

            <p><strong>Important:</strong> ${task.isImportant}</p>

            <p><strong>Completed:</strong> ${task.isCompleted}</p>

            <p><strong>Date Added:</strong> ${task.date}</p>

            <button onclick="toggleComplete(${task.id})">
                Toggle Complete
            </button>

            <button onclick="editTask(${task.id})">
                Edit
            </button>

            <button onclick="deleteTask(${task.id})">
                Delete
            </button>

        </div>

        `;
    });

}

function toggleComplete(id){

    const task = tasks.find(t => t.id === id);

    task.isCompleted = !task.isCompleted;

    console.log(JSON.stringify(tasks));

    displayTasks();

}

function deleteTask(id){

    tasks = tasks.filter(task => task.id !== id);

    console.log(JSON.stringify(tasks));

    displayTasks();

}

function editTask(id){

    const task = tasks.find(t => t.id === id);

    const newName = prompt("Edit Task Name:", task.name);

    if(newName !== null && newName.trim() !== ""){

        task.name = newName.trim();

        console.log(JSON.stringify(tasks));

        displayTasks();

    }

}