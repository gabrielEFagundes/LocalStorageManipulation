const username = document.querySelector('.username');
username.innerHTML = 'User';

document.querySelector('.submitBtn').addEventListener('click', (event) => {
    event.preventDefault();
    const form = document.querySelector('.form');
    let data = new FormData(form);

    for(let [key, val] of data){
        localStorage.setItem(key, val);
    }
});

username.innerHTML = localStorage.getItem("name");