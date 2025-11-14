let num = 0;
let hasTask = false;
const tasksContainer = document.querySelector('.tasks-container');
const reloadBtn = document.querySelector('.reload-btn');

document.querySelector('.submitBtn').addEventListener('click', (event) => {
    event.preventDefault();
    const taskForm = document.querySelector('.form');
    let data = new FormData(taskForm);
    let obj = {};

    for(let [key, val] of data){
        obj[`${key}`] = val;
    }

    hasTask = obj ? true : false;

    localStorage.setItem(`task${num++}`, JSON.stringify(obj));
})

reloadBtn.addEventListener('click', () => {
    
})