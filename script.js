document.addEventListener('DOMContentLoaded', function() {
    const botones = document.querySelectorAll('.btn-curioso');

    botones.forEach(boton =>{
        boton.addEventListener('click', function(){
            const dato = this.getAttribute('data-dato');
            alert(dato);
        });
    });
});