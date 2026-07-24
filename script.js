const input = document.getElementById('todo-input');
const addBtn = document.getElementById('add-btn');
const list = document.getElementById('todo-list');

//try to load save todos from local storage ( if any )
const saved = localStorage.getItem('todos');
const todos = saved ? JSON.parse(saved) : [];

function saveTodos() {
    //save current todos arrays to localStorage 
    localStorage.setItem('todos', JSON.stringify(todos));
}

//create a dom node for a todo object and append to the list 

function createTodoNode(todo, index) {
    const li = document.createElement("li");
    li.classList.add("todo-item");

    //checkbox to toggle completion 
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = todo.completed;
    checkbox.classList.add("todo-check");

    checkbox.addEventListener("change", () => {
        todo.completed = checkbox.checked;

        //Todo: visual feedback
        textSpan.style.textDecoration = todo.completed ? 'line-through' : '';

        saveTodos();

    })

    //text of the todo
    const textSpan = document.createElement("span");
    textSpan.classList.add("todo-text");
    textSpan.textContent = todo.text;
    textSpan.style.margin = '0 8px';
    if (todo.completed) {
        textSpan.style.textDecoration = 'line-through';
    }
    //double-click
    textSpan.addEventListener("dblclick", () => {
        const newText = prompt("Edit Todo", todo.text);
        if (newText !== null) {
            todo.text = newText.trim()
            textSpan.textContent = todo.text;
            saveTodos();
        }
    })

    //delete todo btn
    const dltBtn = document.createElement("button");
    dltBtn.textContent = "Delete";
    dltBtn.classList.add("delete-btn");

    dltBtn.addEventListener("click", () => {
        todos.splice(index, 1);
        render();
        saveTodos();
    });

    li.appendChild(checkbox);
    li.appendChild(textSpan);
    li.appendChild(dltBtn);
    return li

}




function render() {
    list.innerHTML = '';

    //recreate each item
    todos.forEach((todo, index) => {
        const node = createTodoNode(todo, index);
        list.appendChild(node)
    });

}


function addTodo() {
    const text = input.value.trim();
    if (!text) {
        return
    }

    todos.push({ text, completed: false });
    input.value = '';
    render()
    saveTodos()

}

addBtn.addEventListener("click", addTodo);
input.addEventListener('keydown', (e) => {
    if (e.key == 'Enter') {
        addTodo();
    }
})
render();