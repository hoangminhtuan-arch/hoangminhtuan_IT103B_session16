let tasks = ["Quét nhà", "Giặt quần áo", "Rửa bát"];

let taskInput = document.getElementById("taskInput");
let taskList = document.getElementById("taskList");
let addBtn = document.getElementById("addBtn");

function renderTasks() {
  taskList.innerHTML = "";

  tasks.forEach(function (task) {
    let li = document.createElement("li");
    li.textContent = task;
    taskList.appendChild(li);
  });
}

function addTask() {
  let value = taskInput.value.trim();

  if (value === "") {
    alert("Vui lòng nhập tên công việc!");
    return;
  }

  tasks.push(value);

  renderTasks();

  taskInput.value = "";
}

addBtn.addEventListener("click", addTask);
renderTasks();