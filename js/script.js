const hero = document.querySelector(".hero");

const imagenes = [
  "https://picsum.photos/1600/900?image=1050",
  "https://picsum.photos/1600/900?image=1039",
  "https://picsum.photos/1600/900?image=1027"
];

let i = 0;

function cambiarFondo() {
  hero.style.backgroundImage = `url(${imagenes[i]})`;
  i = (i + 1) % imagenes.length;
}

// inicial
cambiarFondo();

// cambiar cada 4 segundos
setInterval(cambiarFondo, 4000);