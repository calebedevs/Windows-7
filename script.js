document.addEventListener('keydown', (e) => {
 
  if (e.altKey && e.key.toLowerCase() === 'c') {
    e.preventDefault();
    const searchLink = document.querySelector('#barradetarefas a');
    if (searchLink) searchLink.click();
  }

  if (e.altKey && e.key.toLowerCase() === 'r') {
    e.preventDefault();
    window.location.href = 'index.html';
  }
});