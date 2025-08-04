document.addEventListener("DOMContentLoaded", () => {
  loadTasks();

  document.getElementById("taskForm").addEventListener("submit", function (e) {
    e.preventDefault();

    const taskTitle = document.getElementById("taskTitle").value;
    const taskDate = document.getElementById("taskDate").value;
    const taskTime = document.getElementById("taskTime").value;

    if (taskTitle && taskDate && taskTime) {
      const task = {
        title: taskTitle,
        date: taskDate,
        time: taskTime
      };

      let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
      tasks.push(task);
      localStorage.setItem("tasks", JSON.stringify(tasks));

      this.reset();
      loadTasks();
    }
  });
});

function loadTasks() {
  const taskList = document.getElementById("taskList");
  taskList.innerHTML = "";

  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

  tasks.sort((a, b) => {
    const aDate = new Date(`${a.date}T${a.time}`);
    const bDate = new Date(`${b.date}T${b.time}`);
    return aDate - bDate;
  });

  tasks.forEach((task, index) => {
    const taskDiv = document.createElement("div");
    taskDiv.className = "task";

    const taskInfo = document.createElement("span");
    taskInfo.innerHTML = `<strong>${task.title}</strong><br>${task.date} at ${task.time}`;

    const timerSpan = document.createElement("div");
    timerSpan.className = "timer";
    taskDiv.appendChild(taskInfo);
    taskDiv.appendChild(timerSpan);

    updateTimer(task, timerSpan); // Initial timer display
    setInterval(() => updateTimer(task, timerSpan), 1000); // Live update every 1s

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.onclick = () => {
      deleteTask(index);
    };

    taskDiv.appendChild(deleteBtn);
    taskList.appendChild(taskDiv);
  });
}

function updateTimer(task, element) {
  const taskTime = new Date(`${task.date}T${task.time}`);
  const now = new Date();
  const diff = taskTime - now;

  if (diff <= 0) {
    element.textContent = "🕓 Time's up!";
    element.style.color = "#ff4e4e";
  } else {
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);
    element.textContent = `⏳ ${hours}h ${minutes}m ${seconds}s left`;
    element.style.color = "#ddd";
  }
}

function deleteTask(index) {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.splice(index, 1);
  localStorage.setItem("tasks", JSON.stringify(tasks));
  loadTasks();
}
