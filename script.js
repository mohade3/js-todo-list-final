// Select elements
const input = document.querySelector("#todo-input");
const addBtn = document.querySelector("#add-btn");
const list = document.querySelector("#todo-list");
const filterBtns = document.querySelectorAll(".filter");
const stats = document.querySelector("#stats");
const clearBtn = document.querySelector("#clear-completed");
const darkBtn = document.querySelector("#dark-toggle");

// Load data
let todos = JSON.parse(localStorage.getItem("todos")) || [];
let currentFilter = "all";

// Save to localStorage
const saveTodos = () => {
    localStorage.setItem("todos", JSON.stringify(todos));
};

// Render todos
const renderTodos = () => {
    list.innerHTML = "";

    let filteredTodos = todos;

    if (currentFilter === "active") {
        filteredTodos = todos.filter(t => !t.completed);
    } else if (currentFilter === "completed") {
        filteredTodos = todos.filter(t => t.completed);
    }

    filteredTodos.forEach(todo => {
        const li = document.createElement("li");
        li.className =
            "list-group-item d-flex justify-content-between align-items-center";

        if (todo.completed) {
            li.classList.add("completed");
        }

        li.textContent = todo.text;

        const btnGroup = document.createElement("div");

        const doneBtn = document.createElement("button");
        doneBtn.textContent = "Done";
        doneBtn.className = "btn btn-success btn-sm me-2";

        doneBtn.addEventListener("click", () => {
            todos = todos.map(t =>
                t.id === todo.id ? { ...t, completed: !t.completed } : t
            );
            saveTodos();
            renderTodos();
        });

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.className = "btn btn-danger btn-sm";

        deleteBtn.addEventListener("click", () => {
            todos = todos.filter(t => t.id !== todo.id);
            saveTodos();
            renderTodos();
        });

        btnGroup.append(doneBtn, deleteBtn);
        li.appendChild(btnGroup);
        list.appendChild(li);
    });

    // Stats (reduce)
    const completedCount = todos.reduce(
        (count, t) => (t.completed ? count + 1 : count),
        0
    );

    stats.textContent = `${completedCount} / ${todos.length} completed`;
};

// Add todo
const addTodo = () => {
    if (input.value.trim() === "") return;

    const newTodo = {
        id: Date.now(),
        text: input.value,
        completed: false
    };

    todos = [...todos, newTodo];
    input.value = "";
    saveTodos();
    renderTodos();
};

// Events
addBtn.addEventListener("click", addTodo);

input.addEventListener("keypress", e => {
    if (e.key === "Enter") {
        addTodo();
    }
});

// Filters
filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
        filterBtns.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        currentFilter = btn.dataset.filter;
        renderTodos();
    });
});

// Clear completed
clearBtn.addEventListener("click", () => {
    todos = todos.filter(t => !t.completed);
    saveTodos();
    renderTodos();
});

// Dark mode
darkBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    localStorage.setItem(
        "darkMode",
        document.body.classList.contains("dark")
    );
});

// Load dark mode
if (localStorage.getItem("darkMode") === "true") {
    document.body.classList.add("dark");
}

// Initial render
renderTodos();
