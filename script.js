let tasks = [];

function addTask() {
    let input = document.getElementById("task-input");
    let taskText = input.value;

    if (taskText.trim() === "") {
        alert("Please enter a task first!");
        return;
    }

    tasks.push(taskText);
    input.value = "";
    renderTasks();
}

function renderTasks() {
    let list = document.getElementById("task-list");
    list.innerHTML = "";

    for (let i = 0; i < tasks.length; i++) {
        let li = document.createElement("li");
        li.className = "task-item";

        li.innerHTML =
            '<span class="task-text">' + tasks[i] + '</span>' +
            '<div class="task-actions">' +
            '<button class="btn-done" onclick="completeTask(' + i + ')">Done</button>' +
            '<button class="btn-delete" onclick="deleteTask(' + i + ')">Delete</button>' +
            '</div>';

        list.appendChild(li);
    }

    if (tasks.length === 0) {
        list.innerHTML =
            '<li style="color: #475569; font-size: 13px; padding: 12px 0; text-align: center;">No tasks yet. Add a task to get started!</li>';
    }

    updateCount();
}

function updateCount() {
    let countEl = document.getElementById("task-count");
    countEl.textContent = tasks.length + " Tasks remaining";
}

function deleteTask(index) {
    tasks.splice(index, 1);
    renderTasks();
}

function completeTask(index) {
    let taskItems = document.querySelectorAll(".task-item");
    let taskEl = taskItems[index];

    let textEl = taskEl.querySelector(".task-text");

    if (textEl.classList.contains("completed")) {
        textEl.classList.remove("completed");
        taskEl.classList.remove("done");
    } else {
        textEl.classList.add("completed");
        taskEl.classList.add("done");
    }
}

// Press Enter to add task
let inputEl = document.getElementById("task-input");

inputEl.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        addTask();
    }
});