let todos = [];
const form = document.getElementById("form");
const input = document.getElementById("inputValue");
const listItems = document.getElementById("items");
form.addEventListener("submit", function (event) {
    event.preventDefault();
    const taskText = input.value.trim();
    if (taskText === "") {
        return;
    }
    const newTodo = {
        id: Date.now().toString(),
        task: taskText
    };
    todos.push(newTodo);
    createTodoElement(newTodo);
    input.value = "";
});
function createTodoElement(todo) {
    const li = document.createElement("li");
    li.setAttribute("data-id", todo.id);
    const span = document.createElement("span");
    span.innerText = todo.task;
    const deleteBtn = document.createElement("button");
    deleteBtn.innerText = "Delete";
    const editBtn = document.createElement("button");
    editBtn.innerText = "Edit";
    li.appendChild(span);
    li.appendChild(deleteBtn);
    li.appendChild(editBtn);
    listItems.appendChild(li);
    deleteBtn.addEventListener("click", function () {
        deleteTodo(todo.id, li);
    });
    editBtn.addEventListener("click", function () {
        editTodo(todo.id, li);
    });
}
function deleteTodo(id, liElement) {
    todos = todos.filter((todo) => todo.id !== id);
    listItems.removeChild(liElement);
}
function editTodo(id, liElement) {
    const todoToEdit = todos.find((todo) => todo.id === id);
    if (!todoToEdit)
        return;
    input.value = todoToEdit.task;
    todos = todos.filter((todo) => todo.id !== id);
    listItems.removeChild(liElement);
}
export {};
