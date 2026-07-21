const form = document.querySelector(".input-area");
const taskInput = document.querySelector("#task-input");
const taskList = document.querySelector("#task-list");
const emptyImage = document.querySelector(".no-tasks-image");

// ------------------------------
// Load Tasks
// ------------------------------

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

renderTasks();

// ------------------------------
// Add Task
// ------------------------------

form.addEventListener("submit", function (e) {
    e.preventDefault();

    const text = taskInput.value.trim();

    if (text === "") {
        alert("Please enter a task.");
        return;
    }

    const task = {
        id: Date.now(),
        text: text,
        completed: false,
    };

    tasks.push(task);

    saveTasks();

    renderTasks();

    taskInput.value = "";
    taskInput.focus();
});

// ------------------------------
// Render Tasks
// ------------------------------

function renderTasks() {

    taskList.innerHTML = "";

    if (tasks.length === 0) {
        emptyImage.style.display = "block";
    } else {
        emptyImage.style.display = "none";
    }

    tasks.forEach((task) => {

        const li = document.createElement("li");
        li.className = "task";

        if (task.completed) {
            li.classList.add("completed");
        }

        li.innerHTML = `
        
            <span class="task-text">${task.text}</span>

            <div class="task-buttons">

                <button class="complete-btn">
                    <i class="fa-solid fa-check"></i>
                </button>

                <button class="edit-btn">
                    <i class="fa-solid fa-pen"></i>
                </button>

                <button class="delete-btn">
                    <i class="fa-solid fa-trash"></i>
                </button>

            </div>

        `;

        // Complete

        li.querySelector(".complete-btn").addEventListener("click", () => {

            task.completed = !task.completed;

            saveTasks();

            renderTasks();

        });

        // Edit

        li.querySelector(".edit-btn").addEventListener("click", () => {

            const updatedTask = prompt("Edit Task", task.text);

            if (updatedTask === null) return;

            if (updatedTask.trim() === "") {
                alert("Task cannot be empty.");
                return;
            }

            task.text = updatedTask.trim();

            saveTasks();

            renderTasks();

        });

        // Delete

        li.querySelector(".delete-btn").addEventListener("click", () => {

            const confirmDelete = confirm("Delete this task?");

            if (!confirmDelete) return;

            tasks = tasks.filter((item) => item.id !== task.id);

            saveTasks();

            renderTasks();

        });

        taskList.appendChild(li);

    });

}

// ------------------------------
// Save Local Storage
// ------------------------------

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}