
// Récupérer les éléments HTML
const remainingTasks = document.getElementById("remainingTasks");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const emptyMessage = document.getElementById("emptyMessage");
const totalTasks = document.getElementById("totalTasks");
const completedTasks = document.getElementById("completedTasks");

// Charger les tâches sauvegardées
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// Sauvegarder les tâches
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Ajouter une tâche
function addTask() {
    const title = taskInput.value.trim();

    if (title === "") {
        alert("Veuillez saisir une tâche !");
        return;
    }

    const task = {
        id: Date.now(),
        title: title,
        completed: false
    };

    tasks.push(task);

    saveTasks();
    displayTasks();

    taskInput.value = "";
}

// Afficher les tâches
function displayTasks() {
    taskList.innerHTML = "";

    if (tasks.length === 0) {
        emptyMessage.style.display = "block";
    } else {
        emptyMessage.style.display = "none";
    }

    tasks.forEach(function(task) {
        const li = document.createElement("li");
        li.className = "task-item";

        if (task.completed) {
            li.classList.add("completed");
        }

        const span = document.createElement("span");
        span.className = "task-text";
        span.textContent = task.title;

        // Bouton terminer
        const completeButton = document.createElement("button");
        completeButton.textContent = task.completed
            ? "Annuler"
            : "Terminer";
        completeButton.className = "complete-btn";

        completeButton.onclick = function() {
            toggleTask(task.id);
        };

        // Bouton modifier
        const editButton = document.createElement("button");
        editButton.textContent = "Modifier";
        editButton.className = "edit-btn";

        editButton.onclick = function() {
            editTask(task.id);
        };

        // Bouton supprimer
        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Supprimer";
        deleteButton.className = "delete-btn";

        deleteButton.onclick = function() {
            deleteTask(task.id);
        };

        const actions = document.createElement("div");
        actions.className = "task-actions";

        actions.appendChild(completeButton);
        actions.appendChild(editButton);
        actions.appendChild(deleteButton);

        li.appendChild(span);
        li.appendChild(actions);

        taskList.appendChild(li);
    });

    // Mettre à jour les statistiques
    totalTasks.textContent = "Total : " + tasks.length;

    const completedCount = tasks.filter(
        task => task.completed
    ).length;

    completedTasks.textContent =
        "Terminées : " + completedCount;
    const remainingCount = tasks.length - completedCount;

    remainingTasks.textContent =
        "Restantes : " + remainingCount;
}

// Marquer une tâche comme terminée
function toggleTask(id) {
    tasks = tasks.map(function(task) {
        if (task.id === id) {
            task.completed = !task.completed;
        }

        return task;
    });

    saveTasks();
    displayTasks();
}

// Modifier une tâche
function editTask(id) {
    const task = tasks.find(task => task.id === id);

    const newTitle = prompt(
        "Modifier la tâche :",
        task.title
    );

    if (newTitle === null) {
        return;
    }

    if (newTitle.trim() === "") {
        alert("Le titre ne peut pas être vide !");
        return;
    }

    task.title = newTitle.trim();

    saveTasks();
    displayTasks();
}

// Supprimer une tâche
function deleteTask(id) {
    const confirmation = confirm(
        "Voulez-vous vraiment supprimer cette tâche ?"
    );

    if (confirmation) {
        tasks = tasks.filter(task => task.id !== id);

        saveTasks();
        displayTasks();
    }
}

// Ajouter une tâche avec la touche Entrée
taskInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        addTask();
    }
});

// Afficher les tâches au démarrage
displayTasks();
