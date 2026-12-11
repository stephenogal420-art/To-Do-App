let tasks = [];

function addTask() {
  const input = document.getElementById("taskInput");
  const text = input.value.trim();
  if (text === "") return;
  tasks.push({ text: text, done: false });
  input.value = "";
  showTasks();
}

function showTasks() {
  let html = "";
  for (let i = 0; i < tasks.length; i++) {
    let doneClass = tasks[i].done ? "done" : "";
    html += '<li class="' + doneClass + '">' + tasks[i].text +
      '<span><button class="done-btn" onclick="toggleDone(' + i + ')">✓</button>' +
      '<button onclick="deleteTask(' + i + ')">X</button></span></li>';
  }
  document.getElementById("taskList").innerHTML = html;
  let left = 0;
  for (let t of tasks) { if (!t.done) left++; }
  document.getElementById("count").innerText = "Tasks left: " + left;
}

function toggleDone(index) {
  tasks[index].done = !tasks[index].done;
  showTasks();
}

function deleteTask(index) {
  tasks.splice(index, 1);
  showTasks();
}