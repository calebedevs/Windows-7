document.addEventListener('keydown', (evento) => {
 
  if (evento.altKey && evento.key.toLowerCase() === 'c') {
    evento.preventDefault();


    const botaoIniciar = document.querySelector('#barradetarefas a');
    if (botaoIniciar) {
      botaoIniciar.click();
    }
  }
});  