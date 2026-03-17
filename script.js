const form = document.getElementById("taskForm");
const taskList = document.getElementById("taskList");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let editId = null;

// Save to LocalStorage
function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Render Tasks
function renderTasks() {
  taskList.innerHTML = "";

  tasks.forEach((task) => {
    const div = document.createElement("div");
    div.className = "card";

    if (task.status === "Completed") {
      div.classList.add("completed");
    }

    div.innerHTML = `
      <h3>${task.title}</h3>
      <p>${task.description}</p>
      <p>Priority: ${task.priority}</p>
      <p>Due: ${task.dueDate || "N/A"}</p>
      <p>Status: ${task.status}</p>
    `;

    // Buttons
    const editBtn = document.createElement("button");
    editBtn.textContent = "Edit";

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";

    const toggleBtn = document.createElement("button");
    toggleBtn.textContent = "Toggle Status";

    // ===== Delete =====
    deleteBtn.onclick = () => {
      tasks = tasks.filter((t) => t.id !== task.id);
      saveTasks();
      renderTasks();
    };

    // ===== Toggle Status =====
    toggleBtn.onclick = () => {
      task.status =
        task.status === "Pending" ? "Completed" : "Pending";
      saveTasks();
      renderTasks();
    };

    // ===== Edit =====
    editBtn.onclick = () => {
      document.getElementById("title").value = task.title;
      document.getElementById("description").value = task.description;
      document.getElementById("priority").value = task.priority;
      document.getElementById("dueDate").value = task.dueDate;

      editId = task.id;
    };

    div.append(editBtn, deleteBtn, toggleBtn);
    taskList.appendChild(div);
  });
}

//Form Submit 
form.addEventListener("submit", (e) => {
  e.preventDefault();

  const newTask = {
    id: editId || crypto.randomUUID(),
    title: title.value,
    description: description.value,
    priority: priority.value,
    dueDate: dueDate.value,
    status: "Pending",
  };

  if (editId) {
    tasks = tasks.map((t) => (t.id === editId ? newTask : t));
    editId = null;
  } else {
    tasks.push(newTask);
  }

  saveTasks();
  renderTasks();
  form.reset();
});

// Initial render
renderTasks();