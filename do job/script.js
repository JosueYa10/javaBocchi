// Mostra ano atual no rodapé
document.getElementById('year').textContent = new Date().getFullYear();

// Botão voltar ao topo
const btnTopo = document.getElementById('btnTopo');
window.onscroll = () => {
  if (document.documentElement.scrollTop > 300) {
    btnTopo.style.display = "block";
  } else {
    btnTopo.style.display = "none";
  }
};
btnTopo.onclick = () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
};

// Navegação suave nos links de âncoras
document.querySelectorAll('a[href^=\"#\"]').forEach(link => {
  link.addEventListener('click', function(e) {
    e.preventDefault();
    document.querySelector(this.getAttribute('href')).scrollIntoView({
      behavior: 'smooth'
    });
  });
});
