let taskData = {};
const todo = document.getElementById('todo');
const progress = document.getElementById('progress');
const completed = document.getElementById('completed');
const addNewTask = document.querySelector('.add-new-task');
let dragElement = null;

// Load tasks from localStorage
if (localStorage.getItem('tasks')) {
    const data = JSON.parse(localStorage.getItem('tasks'));

    // Loop through each column in the saved data
    for (const columnId in data) {
        const column = document.getElementById(columnId); 
        if (column) { 
            data[columnId].forEach(task => {
                const div = document.createElement('div');
                div.classList.add('task');
                div.setAttribute('draggable', 'true');
                div.innerHTML = `
                    <h2>${task.title}</h2>
                    <p>${task.description}</p>
                    <button class="delete-button">Delete</button>
                `;
                column.appendChild(div);
            });
        }
    }
}

// Initialize drag events for all tasks
function initializeDragEvents() {
    document.querySelectorAll('.task').forEach(task => {
        task.addEventListener("dragstart", (e) => {
            dragElement = task;
        });
    });
}
initializeDragEvents();

function DragEvents(column) {
    column.addEventListener("dragenter", (e) => {
        e.preventDefault(); 
        column.classList.add("hover-over");
    });
    
    column.addEventListener("dragleave", (e) => {
        e.preventDefault();
        column.classList.remove("hover-over");
    });
    
    column.addEventListener("dragover", (e) => {
        e.preventDefault();
    });
    
    column.addEventListener("drop", (e) => {
        e.preventDefault();
        column.classList.remove("hover-over");
        if (dragElement) {
            column.appendChild(dragElement);
            saveToLocalStorage(); 
            updateAllCounts();
        }
    });
}

DragEvents(todo);
DragEvents(progress);
DragEvents(completed);

// Function to save all tasks to localStorage
function saveToLocalStorage() {
    const taskData = {};
    
    [todo, progress, completed].forEach(col => {
        const tasks = col.querySelectorAll('.task');
        taskData[col.id] = Array.from(tasks).map(task => ({
            title: task.querySelector('h2').innerText,
            description: task.querySelector('p').innerText
        }));
    });
    
    localStorage.setItem('tasks', JSON.stringify(taskData));
}

// Function to update all column counts
function updateAllCounts() {
    [todo, progress, completed].forEach(col => {
        const tasks = col.querySelectorAll('.task');
        const count = col.querySelector('.right');
        if (count) {
            count.textContent = tasks.length;
        }
    });
}

// Modal functionality
const toggleAddTaskButton = document.getElementById('toggle');
const taskBg = document.querySelector('.add-new-task .overlay');
const addNewTaskButton = document.querySelector('#new-task');

toggleAddTaskButton.addEventListener('click', () => {
    addNewTask.classList.toggle('active');
});

taskBg.addEventListener('click', () => {
    addNewTask.classList.remove('active');
});

addNewTaskButton.addEventListener('click', () => {
    const taskTitle = document.querySelector('#task-title-input').value;
    const taskDescription = document.querySelector('#task-description-input').value;
    
    if (taskTitle.trim() === '' || taskDescription.trim() === '') {
        alert('Please fill in both fields');
        return;
    }
    
    const div = document.createElement('div');
    div.classList.add('task');
    div.setAttribute('draggable', 'true');
    div.innerHTML = `
        <h2>${taskTitle}</h2>
        <p>${taskDescription}</p>
        <button class="delete-button">Delete</button>
    `;

    todo.appendChild(div);
    
    // Add drag event to new task
    div.addEventListener("dragstart", (e) => {
        dragElement = div;
    });
    
    // Add delete functionality
    const deleteBtn = div.querySelector('.delete-button');
    deleteBtn.addEventListener('click', () => {
        div.remove();
        saveToLocalStorage();
        updateAllCounts();
    });
    
    // Save to localStorage and update counts
    saveToLocalStorage();
    updateAllCounts();
    
    // Clear inputs and close modal
    document.querySelector('#task-title-input').value = '';
    document.querySelector('#task-description-input').value = '';
    addNewTask.classList.remove('active');
});

// Add delete functionality to existing tasks
document.querySelectorAll('.delete-button').forEach(btn => {
    btn.addEventListener('click', () => {
        btn.closest('.task').remove();
        saveToLocalStorage();
        updateAllCounts();
    });
});

// Initial count update
updateAllCounts();