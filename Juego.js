modal = document.getElementById("miCantidad");
const btnCerrar = document.querySelector(".cerrar");
const btnStart = document.getElementById("Comenzar");
const btnEmpenzar= document.getElementById("EmpezarButton");
const btnDelete =document.getElementById("BorrarTablero");
const btnStop =document.getElementById("Detener");
let intervalo;
let corriendo = false;

btnStart.addEventListener("click",Abrir);
btnEmpenzar.addEventListener("click", GuardarCantidad);
btnStop.addEventListener("click",  detenerBucle);
btnDelete.addEventListener("click",  BorrarTablero);


function Abrir(){
  const contenedor=document.getElementById("tablero");
  if(contenedor.innerHTML===""){
    AbrirModal();
  }else{
    bucleVida();
  }
}

AbrirModal = () => {
modal.style.display = "block";
const contenedor=document.getElementById("tablero");
contenedor.innerHTML="";
};
btnCerrar.onclick = () => modal.style.display = "none";
window.onclick = (e) => {
  if (e.target === modal) modal.style.display = "none";
};






function GuardarCantidad(){
  let altura=document.getElementById("AlturaCantidad").value;
  let ancho=document.getElementById("BaseCantidad").value;
  if (ancho>3 && ancho<=5000 &&  altura>3 && altura<=5000 ){
    altura=Math.trunc(altura);
    ancho=Math.trunc(ancho);
    modal.style.display = "none";
    document.getElementById("Tamañotablero").innerHTML = ` Tu tablero es de ${altura}x${ancho}`;
 
  }else{
    alert("La altura o el ancho es No cumple la estructura para empezar a jugar");
    document.getElementById("AlturaCantidad").value="";
    document.getElementById("BaseCantidad").value="";
  }
  CrearTabla(altura, ancho);
}

function CrearTabla(TamañotableroAlt,TamañotableroAnc){
  let IdCelda=[];
  let matrizJuego=[];
  const contenedor=document.getElementById("tablero");
  contenedor.style.gridTemplateColumns = `repeat(${TamañotableroAnc}, 1fr)`;
  contenedor.style.gridTemplateRows = `repeat(${TamañotableroAlt}, 1fr)`;
  btnStart.addEventListener("click", (e) => Abrir(e));
    for(let i=0; i<TamañotableroAlt; i++){
      const matrizJuegofila=[];
      for(let j=0; j<TamañotableroAnc; j++){
        const celda = document.createElement("div");
        celda.classList.add("celda");
        celda.dataset.activa = "False";
        celda.id = `${i},${j}`;
        contenedor.appendChild(celda);
        celda.addEventListener("click", (click) => {
        IdCelda.push(tomarID(click));
        if(celda.dataset.activa ==="true"){
          celda.dataset.activa = "False";
          click.target.style.background="";
        }else{
          celda.dataset.activa = "true"
          click.target.style.background="green";
        }
        if (celda.dataset.activa === "true") {
          console.log(`activa: ${i},${j}`);
        }else{
          console.log(`desactivada: ${i},${j}`);
        }
        document.getElementById("Avanzar").addEventListener("click", siguienteGeneracion);
        document.getElementById("Limpiartablero").addEventListener("click",  LimpiarTablero);
      });
      }
      matrizJuego.push(matrizJuegofila); 
    }
  
}

function tomarID(click){
  let ID_celda=click.target.id
    return ID_celda;
  }


function siguienteGeneracion() {
  const celdas = document.querySelectorAll(".celda");
  const nuevasCeldas = {};
  let celdaViva;

  celdas.forEach(celda => {
    const [i, j] = celda.id.split(",").map(Number);

    const vecinos = contarVecinos(i, j);
    celdaViva = celda.dataset.activa === "true";

    if (celdaViva && (vecinos === 2 || vecinos === 3)) {
      nuevasCeldas[celda.id] = true; 
    } else if (!celdaViva && vecinos === 3) {
      nuevasCeldas[celda.id] = true; 
    } else {
      nuevasCeldas[celda.id] = false;
    }
  });

  celdas.forEach(celda => {
    const viva = nuevasCeldas[celda.id];
    celda.dataset.activa = viva ? "true" : "false";
    celda.style.background = viva ? "green" : "";
  });
}

function contarVecinos(i, j) {
  let vivos = 0;
  let vecino;
  for (let x = -1;x<=1; x++){
    for(let y= -1;y<=1; y++){
      if(x===0 && y===0) continue;
      vecino = document.getElementById(`${i + x},${j + y}`);
      if (vecino && vecino.dataset.activa === "true") vivos++;
      }
    }
      return vivos;
}

function LimpiarTablero(){
  const celdas = document.querySelectorAll(".celda");
  celdas.forEach(celda => {
    if(celda.dataset.activa ==="true"){
      celda.dataset.activa = "False";
      celda.style.background="";
      }else{
        celda.style.background="";
      }
  });
}

function BorrarTablero(){
  const contenedor = document.getElementById("tablero");
  while (contenedor.firstChild) {
  contenedor.removeChild(contenedor.firstChild);
  document.getElementById("Tamañotablero").innerHTML="";
}
}

function bucleVida(){
  if (!corriendo) {
    intervalo = setInterval(() => {
      siguienteGeneracion();
    }, 500);
    corriendo = true;
  }
}

function detenerBucle() {
  clearInterval(intervalo);
  corriendo = false;
  console.log("Se detuvo");
}


//const estadoCeldas = Array.from(celdas).map(celda => celda.style.background === green);






