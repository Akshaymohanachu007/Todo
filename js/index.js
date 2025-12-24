const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const message = document.getElementById("message");

let editLi = null;

addBtn.addEventListener("click", () => {
    const taskText = taskInput.value.trim();
    if (taskText === "") return;

    if (editLi) {
        editLi.querySelector("span").textContent = taskText;
        editLi = null;
        addBtn.textContent = "Add";
    } else {
        addTask(taskText);
    }

    taskInput.value = "";
    checkEmpty();
});

function addTask(text) {
    const li = document.createElement("li");
    li.className = "list-group-item d-flex justify-content-between align-items-center border border-2 border-dark mb-2";

    const span = document.createElement("span");
    span.textContent = text;
    span.className = "fs-5";

    const btnGroup = document.createElement("div");

    const completeBtn = document.createElement("button");
    completeBtn.textContent = "✓";
    completeBtn.className = "btn btn-success btn-sm me-2";

    const editBtn = document.createElement("button");
    editBtn.textContent = "Edit";
    editBtn.className = "btn btn-warning btn-sm me-2";

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.className = "btn btn-danger btn-sm";

    completeBtn.addEventListener("click", () => {
        li.classList.toggle("task-complete");
    });

    editBtn.addEventListener("click", () => {
        taskInput.value = span.textContent;
        taskInput.focus();
        addBtn.textContent = "Save";
        editLi = li;
    });

    deleteBtn.addEventListener("click", () => {
        li.remove();
        checkEmpty();
    });

    btnGroup.appendChild(completeBtn);
    btnGroup.appendChild(editBtn);
    btnGroup.appendChild(deleteBtn);

    li.appendChild(span);
    li.appendChild(btnGroup);

    taskList.appendChild(li);
}

function checkEmpty() {
    message.classList.toggle("d-none", taskList.children.length !== 0);
}

checkEmpty();
