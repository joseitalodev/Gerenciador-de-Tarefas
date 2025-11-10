document.addEventListener('DOMContentLoaded', initApp);

function initApp() {
    const taskInput = document.getElementById('taskInput');
    const addTaskBtn = document.getElementById('addTaskBtn');
    const lists = {
        pending: document.getElementById('pendingList'),
        inProgress: document.getElementById('inProgressList'),
        completed: document.getElementById('completedList')
    };

    addTaskBtn.addEventListener('click', () => {
        const text = taskInput.value.trim();
        if (!text) return alert("Por favor, insira uma tarefa.");

        const li = createTaskElement(text);
        lists.pending.appendChild(li);
        saveTasks(lists);
        taskInput.value = '';
    });

    // Delegação de eventos — escuta todos os cliques nas listas
    document.body.addEventListener('click', event => {
        const target = event.target;

        // Botão de remover
        if (target.matches('.remove')) {
            target.closest('li').remove();
            saveTasks(lists);
            return;
        }

        // Clique em uma tarefa
        if (target.matches('li')) {
            const li = target;
            const parentId = li.parentElement.id;

            if (parentId === 'pendingList') moveTask(li, lists.inProgress);
            else if (parentId === 'inProgressList') moveTask(li, lists.completed);
            else moveTask(li, lists.pending);

            saveTasks(lists);
        }
    });

    loadTasks(lists);
}

function createTaskElement(text) {
    const li = document.createElement('li');
    li.dataset.text = text;

    const span = document.createElement('span');
    span.textContent = text;
    li.appendChild(span);

    const removeBtn = document.createElement('button');
    removeBtn.textContent = 'Remover';
    removeBtn.className = 'remove';
    li.appendChild(removeBtn);

    return li;
}

function moveTask(taskItem, targetList) {
    targetList.appendChild(taskItem);
    taskItem.classList.toggle('completed', targetList.id === 'completedList');
}

function saveTasks(lists) {
    const tasks = {};
    for (const [key, list] of Object.entries(lists)) {
        tasks[key] = Array.from(list.children).map(li => li.dataset.text);
    }
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

function loadTasks(lists) {
    const tasks = JSON.parse(localStorage.getItem('tasks'));
    if (!tasks) return;

    for (const [key, taskArray] of Object.entries(tasks)) {
        taskArray.forEach(text => {
            const li = createTaskElement(text);
            if (key === 'completed') li.classList.add('completed');
            lists[key].appendChild(li);
        });
    }
}
