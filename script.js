// Store tasks in an array (state management)
let tasks = [];

// DOM elements
const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");

// Add task (button click)
addTaskBtn.addEventListener("click", addTask);

// Add task (Enter key)
taskInput.addEventListener("keypress", function (event) {
    if (event.key === "Enter") {
        addTask();
    }
});

// Function to add a task
function addTask() {
    const taskText = taskInput.value.trim();

    // Prevent empty tasks
    if (taskText === "") {
        alert("Task cannot be empty!");
        return;
    }

    // Add task to array
    tasks.push({
        text: taskText,
        completed: false
    });

    console.log("Task added:", taskText);

    taskInput.value = "";
    renderTasks();
}

// Render tasks to UI
function renderTasks() {
    taskList.innerHTML = "";

    tasks.forEach((task, index) => {
        const li = document.createElement("li");

        // Toggle completed class
        if (task.completed) {
            li.classList.add("completed");
        }

        li.textContent = task.text;

        // Delete button
        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.classList.add("delete-btn");
        deleteBtn.dataset.index = index;

        li.appendChild(deleteBtn);
        li.dataset.index = index;

        taskList.appendChild(li);
    });
}

// Event delegation for complete & delete
taskList.addEventListener("click", function (event) {

    const index = event.target.dataset.index;

    // Delete task
    if (event.target.classList.contains("delete-btn")) {
        tasks.splice(index, 1);
        console.log("Task deleted");
    }
    // Toggle complete
    else if (event.target.tagName === "LI") {
        tasks[index].completed = !tasks[index].completed;
        console.log("Task toggled");
    }

    renderTasks();
});
