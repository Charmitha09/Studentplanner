function addTask() {
    let task = document.getElementById("taskInput").value;
    let date = document.getElementById("dateInput").value;

    if (task === "") {
        alert("Enter a task!");
        return;
    }

    let li = document.createElement("li");

    li.innerHTML = `
        <span onclick="toggleTask(this)">
            ${task} (${date})
        </span>
        <button onclick="deleteTask(this)">❌</button>
    `;

    document.getElementById("taskList").appendChild(li);

    document.getElementById("taskInput").value = "";
    document.getElementById("dateInput").value = "";
}

function deleteTask(btn) {
    btn.parentElement.remove();
}

function toggleTask(element) {
    element.classList.toggle("completed");
}