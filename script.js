let data = new Date();
let dataFormatada = data.toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' });
document.getElementById('data').innerText = dataFormatada;

const button = document.querySelector('button');

button.addEventListener('click', () => {
    const taskList = document.querySelector('.tasksContainer');
    const input = document.querySelector('input');
    const newTask = document.createElement('li');
    newTask.innerText = input.value;
    
    if(input.value)
    taskList.appendChild(newTask);
    input.value = '';
}
);