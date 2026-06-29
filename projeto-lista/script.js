// Captura os elementos da tela
const taskInput = document.getElementById('task-input');
const addBtn = document.getElementById('add-btn');
const taskList = document.getElementById('task-list');
const taskCounter = document.getElementById('task-counter');

// Array que guardará nossas strings de tarefas
let tasks = [];

// Função para atualizar o contador no rodapé
function updateCounter() {
    const total = tasks.length;
    if (total === 0) {
        taskCounter.textContent = "Nenhuma tarefa pendente";
    } else if (total === 1) {
        taskCounter.textContent = "1 tarefa listada";
    } else {
        taskCounter.textContent = `${total} tarefas listadas`;
    }
}

// Função para renderizar a lista na tela
function renderTasks() {
    taskList.innerHTML = ''; // Limpa a lista antes de redesenhar

    tasks.forEach((task, index) => {
        // Cria o elemento da lista (li)
        const li = document.createElement('li');
        li.className = `task-item ${task.completed ? 'completed' : ''}`;

        // Cria o texto da tarefa
        const span = document.createElement('span');
        span.className = 'task-text';
        span.textContent = task.text;
        
        // Evento de clique no texto: alterna o estado de concluído
        span.addEventListener('click', () => {
            task.completed = !task.completed;
            renderTasks(); // Recarrega o visual
        });

        // Cria o botão de deletar (Ícone de lixeira simples)
        const deleteBtn = document.createElement('button');
        deleteBtn.className = 'delete-btn';
        deleteBtn.textContent = '❌';
        
        // Evento de clique para remover a tarefa
        deleteBtn.addEventListener('click', () => {
            tasks.splice(index, 1); // Remove do array pelo índice
            renderTasks();
            updateCounter();
        });

        // Junta os elementos criados dentro da tag <li>
        li.appendChild(span);
        li.appendChild(deleteBtn);
        
        // Coloca a tag <li> dentro da nossa <ul> principal
        taskList.appendChild(li);
    });
}

// Função executada ao clicar no botão "+" ou apertar Enter
function addNewTask() {
    const text = taskInput.value.trim();
    
    if (text !== '') {
        // Adiciona um objeto estruturado no array de tarefas
        tasks.push({ text: text, completed: false });
        taskInput.value = ''; // Limpa o campo
        renderTasks();
        updateCounter();
    }
}

// Ouvintes de Eventos (Botão e Teclado)
addBtn.addEventListener('click', addNewTask);

taskInput.addEventListener('keypress', (event) => {
    if (event.key === 'Enter') {
        addNewTask();
    }
});

// Inicializa o contador vazio ao carregar
updateCounter();
