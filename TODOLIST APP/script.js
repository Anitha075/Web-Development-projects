let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function displayTasks() {
  const taskList = document.getElementById("taskList");
  taskList.innerHTML = "";

  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    li.className = task.completed ? "completed" : "";
    li.innerHTML = `
      <span onclick="toggleComplete(${index})">${task.text}</span>
      <div class="actions">
        <button class="edit-btn" onclick="editTask(${index})">✏</button>
        <button class="delete-btn" onclick="deleteTask(${index})">❌</button>
      </div>
    `;
    taskList.appendChild(li);
  });
}

function addTask() {
  const input = document.getElementById("taskInput");
  const text = input.value.trim();

  if (text === "") {
    alert("Enter a valid task.");
    return;
  }

  tasks.push({ text: text, completed: false });
  saveTasks();
  displayTasks();
  input.value = "";
}

function deleteTask(index) {
  tasks.splice(index, 1);
  saveTasks();
  displayTasks();
}

function toggleComplete(index) {
  tasks[index].completed = !tasks[index].completed;
  saveTasks();
  displayTasks();
}

function editTask(index) {
  const newText = prompt("Edit your task:", tasks[index].text);
  if (newText !== null && newText.trim() !== "") {
    tasks[index].text = newText.trim();
    saveTasks();
    displayTasks();
  }
}

function filterTasks() {
  const query = document.getElementById("searchInput").value.toLowerCase();
  const items = document.querySelectorAll("#taskList li");

  items.forEach((item) => {
    const taskText = item.querySelector("span").textContent.toLowerCase();
    item.style.display = taskText.includes(query) ? "flex" : "none";
  });
}

// Initialize
displayTasks();