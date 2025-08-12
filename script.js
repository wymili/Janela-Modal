function abrirModal() {
    const modal = document.getElementById('Janela-Modal')
    modal.classList.add('abrir')

    modal.addEventListener('click', (e) => {
        if(e.target.id == 'fechar' || e.target.id == 'Janela-Modal'){
            modal.classList.remove('abrir') 
        }
    })
}

