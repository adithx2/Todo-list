const addTaskBtn = document.getElementById("addTaskBtn");
const deleteTaskBtn = document.getElementById("deleteTaskBtn");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

// Add Task Function
addTaskBtn.addEventListener("click", () => {
    const taskText = taskInput.value.trim();

    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

    const li = document.createElement("li");
    li.textContent = taskText;
    li.classList.add("list-group-item", "d-flex", "justify-content-between", "align-items-center");

    
    li.addEventListener("click", () => {
        li.classList.toggle("completed");
    });

    //delete button

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "✖";
    deleteBtn.classList.add("btn", "btn-sm", "btn-outline-danger");
    deleteBtn.addEventListener("click", (e) => {
        e.stopPropagation(); 
        li.remove();
    });

    li.appendChild(deleteBtn);
    taskList.appendChild(li);

    taskInput.value = "";
});

// Clear all tasks
deleteTaskBtn.addEventListener("click", () => {
    if (confirm("Are you sure you want to delete all tasks?")) {
        taskList.innerHTML = "";
    }
});