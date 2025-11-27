let num;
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

    localStorage.setItem(`task${num++}`, JSON.stringify(obj));
})

reloadBtn.addEventListener('click', () => {
    let tasksData;

    if(localStorage.length > 0){
        for(let i = 0; i < localStorage.length; i++){
            tasksData = JSON.parse(localStorage.getItem(`task${i}`));
            // document.querySelector(".task-title").innerHTML = localStorage.getItem("task1").title;
        }
    }
    console.log(tasksData);
})

// I'll finish this later, really later.