const taskForm = document.getElementById("taskForm");
const taskList = document.getElementById("taskList");
let tasks = JSON.parse(localStorage.getItem("tasks") || "[]");

function renderTasks() {
  taskList.innerHTML = "";
  tasks.forEach((task, idx) => {
    const li = document.createElement("li");
    li.className = "task-item" + (task.completed ? " completed" : "");
    li.innerHTML = `
      <div>
        <strong>${task.text}</strong>
        ${
          task.dateTime
            ? `<small style="margin-left:8px;">${task.dateTime.replace(
                "T",
                " "
              )}</small>`
            : ""
        }
      </div>
      <div class="task-controls">
        <button onclick="toggleComplete(${idx})">✓</button>
        <button onclick="editTask(${idx})">✎</button>
        <button onclick="deleteTask(${idx})">🗑</button>
      </div>
    `;
    taskList.appendChild(li);
  });
}

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

taskForm.onsubmit = function (e) {
  e.preventDefault();
  const text = document.getElementById("taskInput").value.trim();
  const dateTime = document.getElementById("dateTimeInput").value;
  if (text) {
    tasks.push({ text, dateTime, completed: false });
    saveTasks();
    renderTasks();
  }
  taskForm.reset();
};

window.toggleComplete = function (idx) {
  tasks[idx].completed = !tasks[idx].completed;
  saveTasks();
  renderTasks();
};

window.deleteTask = function (idx) {
  if (confirm("Delete this task?")) {
    tasks.splice(idx, 1);
    saveTasks();
    renderTasks();
  }
};

window.editTask = function (idx) {
  const li = taskList.children[idx];
  li.classList.add("editing");
  li.innerHTML = `
    <input type="text" value="${tasks[idx].text}" id="editTaskText${idx}">
    <input type="datetime-local" value="${tasks[idx].dateTime}" id="editTaskDate${idx}">
    <button onclick="saveEdit(${idx})">Save</button>
    <button onclick="renderTasks()">Cancel</button>
  `;
};

window.saveEdit = function (idx) {
  const newText = document.getElementById(`editTaskText${idx}`).value.trim();
  const newDate = document.getElementById(`editTaskDate${idx}`).value;
  if (newText) {
    tasks[idx].text = newText;
    tasks[idx].dateTime = newDate;
    saveTasks();
    renderTasks();
  }
};

renderTasks();
