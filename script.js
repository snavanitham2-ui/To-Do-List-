let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
  showTasks();
}

function addTask() {
  let input = document.getElementById("taskInput");
  let text = input.value.trim();
  if (text === "") return;
  tasks.push({ text: text, done: false });
  input.value = "";
  saveTasks();
}

function toggleTask(index) {
  tasks[index].done = !tasks[index].done;
  saveTasks();
}

function deleteTask(index) {
  tasks.splice(index, 1);
  saveTasks();
}

function showTasks() {
  let list = document.getElementById("taskList");
  list.innerHTML = "";
  tasks.forEach((task, index) => {
    let li = document.createElement("li");
    if (task.done) li.classList.add("done");
    li.innerHTML = `<span onclick="toggleTask(${index})">${task.text}</span> <button onclick="deleteTask(${index})">X</button>`;
    list.appendChild(li);
  });
}

showTasks();
