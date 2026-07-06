const btn = document.getElementById('Theme');

btn.addEventListener('click', function(e) {

    e.preventDefault(); 
    
    document.body.classList.toggle('dark-theme');
    
    if (document.body.classList.contains('dark-theme')) {
        btn.innerText = 'Dark Theme';
    } else {
        btn.innerText = 'Light Theme'; 
    }
});