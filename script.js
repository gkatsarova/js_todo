let todos = [];

const todoForm = document.getElementById('todo-form');
const todoInput = document.getElementById('todo-input');
const todoList = document.getElementById('todo-list');

const totalDisplay = document.getElementById('total-count');
const activeDisplay = document.getElementById('active-count');
const completedDisplay = document.getElementById('completed-count');

function render() {
    todoList.innerHTML = '';  

    todos.forEach((todo, index) => {
        const li = document.createElement('li');
        if (todo.completed) li.classList.add('completed');

        li.innerHTML = `
            <div class="circle" data-action="toggle" data-index="${index}">
                ${todo.completed ? '<span style="color:white; font-size:14px;">✓</span>' : ''}
            </div>
            <span class="todo-text" data-action="toggle" data-index="${index}">
                ${todo.text}
            </span>
            <button class="delete-btn" data-action="delete" data-index="${index}">×</button>
        `;
        
        todoList.appendChild(li);
    });

    updateStats();
}

function updateStats() {
    const total = todos.length;
    const completed = todos.filter(t => t.completed).length;

    totalDisplay.textContent = total;
    activeDisplay.textContent = total - completed;
    completedDisplay.textContent = completed;
}

todoForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const text = todoInput.value.trim();
    if (text !== "") {
        todos.push({ text: text, completed: false });
        todoInput.value = '';
        render();
    }
});

todoList.addEventListener('click', (e) => {
    const index = e.target.dataset.index;
    const action = e.target.dataset.action;

    if (index === undefined) return;

    if (action === 'toggle') {
        todos[index].completed = !todos[index].completed;
    } else if (action === 'delete') {
        todos.splice(index, 1);
    }

    render();
});

render();