let tasksData = {};

const todo = document.querySelector("#todo");
const progress = document.querySelector("#progress");
const done = document.querySelector("#done");

const columns = [todo, progress, done];

let dragElement = null;

/* -------------------- COUNT UPDATE -------------------- */

function updateCounts() {
    columns.forEach((col) => {
        const tasks = col.querySelectorAll(".task");
        const count = col.querySelector(".heading .right");

        count.innerText = tasks.length;
    });
}

/* -------------------- SAVE TASKS -------------------- */

function saveTasks() {
    tasksData = {};

    columns.forEach((col) => {
        const tasks = [...col.querySelectorAll(".task")];

        tasksData[col.id] = tasks.map((task) => ({
            title: task.querySelector("h2").innerText,
            desc: task.querySelector("p").innerText,
        }));
    });

    localStorage.setItem("tasks", JSON.stringify(tasksData));
}

/* -------------------- DELETE EVENT -------------------- */

function addDeleteEvent(taskDiv) {
    const deleteBtn = taskDiv.querySelector("button");

    deleteBtn.addEventListener("click", () => {
        taskDiv.remove();

        updateCounts();
        saveTasks();
    });
}

/* -------------------- DRAG EVENT -------------------- */

function addDragEvent(taskDiv) {
    taskDiv.addEventListener("dragstart", () => {
        dragElement = taskDiv;
    });
}

/* -------------------- CREATE TASK -------------------- */

function createTask(title, desc, column) {
    const div = document.createElement("div");

    div.classList.add("task");
    div.setAttribute("draggable", "true");

    div.innerHTML = `
        <h2>${title}</h2>
        <p>${desc}</p>
        <button>Delete</button>
    `;

    addDragEvent(div);
    addDeleteEvent(div);

    column.appendChild(div);

    return div;
}

/* -------------------- LOAD SAVED TASKS -------------------- */

if (localStorage.getItem("tasks")) {
    const data = JSON.parse(localStorage.getItem("tasks"));

    for (const col in data) {
        const column = document.querySelector(`#${col}`);

        data[col].forEach((task) => {
            createTask(task.title, task.desc, column);
        });
    }

    /* HTML ke hardcoded tasks remove kar do */
    const defaultTask = document.querySelector("#todo > .task");
    if (defaultTask) {
        defaultTask.remove();
    }
}

/* -------------------- EXISTING HTML TASKS -------------------- */

document.querySelectorAll(".task").forEach((task) => {
    addDragEvent(task);
    addDeleteEvent(task);
});

updateCounts();

/* -------------------- DROP LOGIC -------------------- */

function addDragEventsOnColumn(column) {
    column.addEventListener("dragenter", (e) => {
        e.preventDefault();
        column.classList.add("hover-over");
    });

    column.addEventListener("dragleave", (e) => {
        e.preventDefault();
        column.classList.remove("hover-over");
    });

    column.addEventListener("dragover", (e) => {
        e.preventDefault();
    });

    column.addEventListener("drop", (e) => {
        e.preventDefault();

        if (dragElement) {
            column.appendChild(dragElement);

            updateCounts();
            saveTasks();
        }

        column.classList.remove("hover-over");
    });
}

columns.forEach((column) => {
    addDragEventsOnColumn(column);
});

/* -------------------- MODAL -------------------- */

const toggleModalButton = document.querySelector("#toggle-modal");
const modalBg = document.querySelector(".modal .bg");
const modal = document.querySelector(".modal");
const addTaskButton = document.querySelector("#add-new-task");

toggleModalButton.addEventListener("click", () => {
    modal.classList.add("active");
});

modalBg.addEventListener("click", () => {
    modal.classList.remove("active");
});

/* -------------------- ADD TASK -------------------- */

addTaskButton.addEventListener("click", () => {
    const taskTitle = document.querySelector("#task-title-input").value;
    const taskDesc = document.querySelector("#task-desc-input").value;

    if (!taskTitle.trim()) {
        alert("Please enter task title");
        return;
    }

    createTask(taskTitle, taskDesc, todo);

    updateCounts();
    saveTasks();

    document.querySelector("#task-title-input").value = "";
    document.querySelector("#task-desc-input").value = "";

    modal.classList.remove("active");
}); 