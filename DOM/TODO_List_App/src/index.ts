
interface Todo {
    id: string;
    task: string;
}


let todos: Todo[] = [];


const form = document.getElementById("form") as HTMLFormElement;
const input = document.getElementById("inputValue") as HTMLInputElement;
const listItems = document.getElementById("items") as HTMLUListElement;


form.addEventListener("submit", function (event: Event) {
    event.preventDefault();

    const taskText: string = input.value.trim();

    if (taskText === "") {
        return; 
    }

    const newTodo: Todo = {
        id: Date.now().toString(),
        task: taskText
    };

    todos.push(newTodo);

    createTodoElement(newTodo);

    input.value = ""; 
});



function createTodoElement(todo: Todo): void {

    const li: HTMLLIElement = document.createElement("li");
    li.setAttribute("data-id", todo.id);


    const span: HTMLSpanElement = document.createElement("span");
    span.innerText = todo.task;

    const deleteBtn: HTMLButtonElement = document.createElement("button");
    deleteBtn.innerText = "Delete";

    const editBtn: HTMLButtonElement = document.createElement("button");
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


function deleteTodo(id: string, liElement: HTMLLIElement): void {

    todos = todos.filter((todo) => todo.id !== id);

    listItems.removeChild(liElement);
}



function editTodo(id: string, liElement: HTMLLIElement): void {

    const todoToEdit = todos.find((todo) => todo.id === id);

    if (!todoToEdit) return;

    input.value = todoToEdit.task;

    todos = todos.filter((todo) => todo.id !== id);

    listItems.removeChild(liElement);
}