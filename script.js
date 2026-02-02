document.addEventListener("DOMContentLoaded", () => {
    const taskInput = document.getElementById("taskInput");
    const addBtn = document.getElementById("addBtn");
    const taskList = document.getElementById("taskList");
    const categorySelect = document.getElementById("category");
    const progress = document.getElementById("progress");
    const themeToggle = document.getElementById("themeToggle");

    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    function saveTasks() {
        localStorage.setItem("tasks", JSON.stringify(tasks));
    }

    function updateProgress() {
        const completed = tasks.filter(t => t.done).length;
        progress.textContent = `${completed} / ${tasks.length} Completed`;
    }

    function renderTasks() {
        taskList.innerHTML = "";

        tasks.forEach((task, index) => {
            const li = document.createElement("li");
            if (task.done) li.classList.add("completed");

            const textSpan = document.createElement("span");
            textSpan.textContent = task.text;

            const catSpan = document.createElement("span");
            catSpan.textContent = task.category;
            catSpan.className = "category " + task.category;

            const delBtn = document.createElement("button");
            delBtn.textContent = "X";
            delBtn.className = "delete-btn";

            li.appendChild(textSpan);
            li.appendChild(catSpan);
            li.appendChild(delBtn);
            taskList.appendChild(li);

            li.addEventListener("click", () => {
                tasks[index].done = !tasks[index].done;
                saveTasks();
                renderTasks();
            });

            delBtn.addEventListener("click", (e) => {
                e.stopPropagation();
                tasks.splice(index, 1);
                saveTasks();
                renderTasks();
            });
        });

        updateProgress();
    }

    addBtn.addEventListener("click", () => {
        const text = taskInput.value.trim();
        if (!text) return;

        tasks.push({ text: text, category: categorySelect.value, done: false });
        taskInput.value = "";
        saveTasks();
        renderTasks();
    });

    themeToggle.addEventListener("click", () => {
        document.body.classList.toggle("dark");
    });

    renderTasks();
});
