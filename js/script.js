const addBtn = document.getElementById("add-btn");
const todoInput = document.getElementById("todo-input");
const dateInput = document.getElementById("date-input");
const todoList = document.getElementById("todo-list");
const filterTodo = document.getElementById("filter-todo");
const deleteAll = document.getElementById("delete-all");

addBtn.addEventListener("click", addTodo);
filterTodo.addEventListener("change", filterTasks);
deleteAll.addEventListener("click", () => (todoList.innerHTML = emptyRow()));

function emptyRow() {
  return `<tr class="empty"><td colspan="4">No task found</td></tr>`;
}

function addTodo() {
  if (todoInput.value === "" || dateInput.value === "") {
    alert("Please fill all fields");
    return;
  }

  if (todoList.querySelector(".empty")) {
    todoList.innerHTML = "";
  }

  const row = document.createElement("tr");
  row.innerHTML = `
    <td>${todoInput.value}</td>
    <td>${dateInput.value}</td>
    <td class="status uncompleted">Pending</td>
    <td>
      <button class="action-btn done">Done</button>
      <button class="action-btn delete">Delete</button>
    </td>
  `;

  todoList.appendChild(row);
  todoInput.value = "";
  dateInput.value = "";
}

todoList.addEventListener("click", (e) => {
  if (e.target.classList.contains("done")) {
    const status = e.target.closest("tr").querySelector(".status");
    status.textContent = "Done";
    status.classList.remove("uncompleted");
    status.classList.add("completed");
  }

  if (e.target.classList.contains("delete")) {
    e.target.closest("tr").remove();
    if (!todoList.children.length) {
      todoList.innerHTML = emptyRow();
    }
  }
});

function filterTasks(e) {
  const rows = todoList.querySelectorAll("tr");
  rows.forEach((row) => {
    const status = row.querySelector(".status");
    if (!status) return;

    if (e.target.value === "all") row.style.display = "";
    if (e.target.value === "completed")
      row.style.display = status.classList.contains("completed") ? "" : "none";
    if (e.target.value === "uncompleted")
      row.style.display = status.classList.contains("uncompleted") ? "" : "none";
  });
}
