let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function addTask() {
    const input = document.getElementById("taskInput");
    const text = input.value.trim();
    if (input.value === "") return;

    tasks.push({
        id: Date.now(),
        text: input.value,
        completed: false
    });

    input.value = "";
    saveAndRender();
}



function renderTasks() {
    const list = document.getElementById("taskList");
    list.innerHTML = "";

    tasks.forEach(task => {
        const li = document.createElement("li");
        if (task.completed) li.classList.add("completed");

        li.innerHTML = `
            <span onclick="toggleTask(${task.id})">✔ ${task.text}</span>
            <span class="delete" onclick="deleteTask(${task.id})">❌</span>
        `;
        list.appendChild(li);
    });

    updateProgress();
}

function toggleTask(id) {
    tasks = tasks.map(t =>
        t.id === id ? { ...t, completed: !t.completed } : t
    );
    saveAndRender();
}

function deleteTask(id) {
    tasks = tasks.filter(t => t.id !== id);
    saveAndRender();
}

function updateProgress() {
    const bar = document.getElementById("progress-bar");
    const completed = tasks.filter(t => t.completed).length;
    const percent = tasks.length ? Math.round((completed / tasks.length) * 100) : 0;

    bar.style.width = percent + "%";
    bar.textContent = percent + "%";

    document.getElementById("celebrate")
        .classList.toggle("hidden", percent !== 100);
}

function saveAndRender() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
    renderTasks();
}

renderTasks();

document.getElementById("taskInput").addEventListener("keypress", function(e) {
    if (e.key === "Enter") {
        addTask();
    }
});

