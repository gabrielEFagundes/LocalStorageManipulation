const darkBtn = document.getElementById('dark-modeBtn');
const onDarkTheme = Boolean;

darkBtn.addEventListener('click', () => {
    let dark = toggleTheme();

    if(dark){
        localStorage.setItem('theme', 'dark');

    }else{
        localStorage.setItem('theme', 'light');
    }
});

function toggleTheme(){
    document.body.classList.toggle('dark-mode');
    return !onDarkTheme ? true : false;
}

// ehh...