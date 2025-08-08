interface TodoItem {
    id: number;
    title: string;
    isCompleted: boolean;
}

const apiUrl = 'http://localhost:5109/api/Todo';
const todoList = document.getElementById('todo-list') as HTMLUListElement;
const input = document.getElementById('todo-input') as HTMLInputElement;
const addBtn = document.getElementById('add-btn') as HTMLButtonElement;
const filter = document.getElementById('filter') as HTMLSelectElement;

const responseMessage = document.getElementById('responseMessage') as HTMLDivElement;


let todos: TodoItem[] = [];


//Fetch todos from the API
//This function retrieves the list of todos from the API and renders them
async function fetchTodos(){
    try {
        const response = await fetch(apiUrl);
        if (!response.ok) throw new Error('Failed to fetch todos');

        todos = await response.json();
        renderTodos();
    } catch (error) {
        console.error(error);
        showMessage('Failed to load todos ❌', 'danger');
    }
}

//add new todo
//This function adds a new todo item to the list by sending a POST request to the API
async function addTodo() {
    if(!input.value.trim()) return;
    const newTodo = {title: input.value, isCompleted: false};
    try {
        const res = await fetch(apiUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(newTodo)
        });

        if (!res.ok) throw new Error('Failed to create todo');

        showMessage('Todo created successfully! ✅', 'success');
        input.value = '';
        fetchTodos();
    } 
    catch (error) {
        console.error(error);
        showMessage('There was an error submitting the form ❌', 'danger');
    }
}
//Toggle todo completion status
//This function toggles the completion status of a todo item by sending a PUT request to the
async function toggleTodo(id: number, isCompleted: boolean)
{
    //Find the todo item by id
    const todo = todos.find(t => t.id ===id);
    if(!todo) return;
    todo.isCompleted = !isCompleted;
    try {
        await fetch(`${apiUrl}/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(todo)
        });
        fetchTodos();
    } catch (error) {
        console.error(error);
        showMessage('Error updating todo ❌', 'danger');
    }
}

//render list
function renderTodos() {
todoList.innerHTML = '';
let filtered = todos;
if (filter.value === 'completed') {
    filtered = todos.filter(todo => todo.isCompleted);
}  
else if(filter.value === 'pending'){
    filtered = todos.filter(todo => !todo.isCompleted);
} 

filtered.forEach(todo =>{
    const li = document.createElement('li');
    li.textContent = todo.title;
    li.style.textDecoration = todo.isCompleted ? 'line-through' : 'none';
    li.onclick = () => toggleTodo(todo.id, todo.isCompleted);
    todoList.appendChild(li);
});
}

//Show feedback message
function showMessage(message: string, type: 'success' | 'danger'){
    responseMessage.classList.remove('d-none', 'alert-success', 'alert-danger');
    responseMessage.textContent = message;
    responseMessage.classList.add(type === 'success' ? 'alert-success' : 'alert-danger');
    responseMessage.style.color = type === 'success' ? 'green' : 'red';
}

//event bindings
addBtn.onclick = addTodo;
filter.onchange = renderTodos;

//Initial fetch of todos
fetchTodos();
