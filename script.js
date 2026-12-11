// Get elements from the page
const taskInput = document.getElementById("taskInput");
const taskTime = document.getElementById("taskTime");
const taskCategory = document.getElementById("taskCategory");
const taskPriority = document.getElementById("taskPriority");
const taskList = document.getElementById("taskList");
const addButton = document.getElementById("addButton");

// Load saved tasks
let tasks = JSON.parse(localStorage.getItem("myTasks")) || [];

// Show today's date
document.getElementById("today").textContent =
    new Date().toLocaleDateString();

// Add a new task
function addTask() {
    const name = taskInput.value.trim();

    if (name === "") {
        alert("Please enter a task!");
        return;
    }

    const task = {
        name: name,
        time: taskTime.value,
        category: taskCategory.value,
        priority: taskPriority.value,
        completed: false
    };

    tasks.push(task);

    saveTasks();
    showTasks();

    taskInput.value = "";
    taskTime.value = "";
}

// Save tasks in the browser
function saveTasks() {
    localStorage.setItem("myTasks", JSON.stringify(tasks));
}

// Display all tasks
function showTasks() {
    taskList.innerHTML = "";

    if (tasks.length === 0) {
        taskList.innerHTML =
            '<p class="empty">No tasks yet. Add your first task!</p>';
    }

    tasks.forEach(function(task, index) {
        const taskDiv = document.createElement("div");

        taskDiv.className = "task";

        if (task.completed) {
            taskDiv.classList.add("completed");
        }

        taskDiv.innerHTML = `
            <div class="task-info">
                <h3>${task.name}</h3>
                <p>
                    ${task.time || "No time"} |
                    ${task.category} |
                    ${task.priority} Priority
                </p>
            </div>

            <div class="task-buttons">
                <button class="done-button"
                    onclick="completeTask(${index})">
                    ${task.completed ? "Undo" : "Done"}
                </button>

                <button class="delete-button"
                    onclick="deleteTask(${index})">
                    Delete
                </button>
            </div>
        `;

        taskList.appendChild(taskDiv);
    });

    updateStats();
}

// Mark task as completed
function completeTask(index) {
    tasks[index].completed = !tasks[index].completed;

    saveTasks();
    showTasks();
}

// Delete a task
function deleteTask(index) {
    tasks.splice(index, 1);

    saveTasks();
    showTasks();
}

// Update task numbers and progress
function updateStats() {
    const total = tasks.length;

    const completed = tasks.filter(function(task) {
        return task.completed;
    }).length;

    const remaining = total - completed;

    let percentage = 0;

    if (total > 0) {
        percentage = Math.round((completed / total) * 100);
    }

    document.getElementById("totalTasks").textContent = total;
    document.getElementById("completedTasks").textContent = completed;
    document.getElementById("remainingTasks").textContent = remaining;

    document.getElementById("progress").style.width =
        percentage + "%";

    document.getElementById("progressText").textContent =
        percentage + "% Completed";
}

// Button click
addButton.addEventListener("click", addTask);

// Show saved tasks when page opens
showTasks();