
const btnMostrar = document.getElementById('btnMostrar');
const toast = document.getElementById('toast');


btnMostrar.addEventListener('click', () => {
 
  toast.classList.toggle('visivel');
  toast.classList.toggle('oculto');


  if (toast.classList.contains('visivel')) {
    btnMostrar.textContent = 'Ocultar Mensagem';
  } else {
    btnMostrar.textContent = 'Mostrar Mensagem';
  }
});
