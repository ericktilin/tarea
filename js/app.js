const btnGuardar= document.querySelector(".btnGuardar");
const saludo= document.querySelector(".saludo");
const nombre= document.querySelector(".nombre");

//cargar la informacion de local storage
const textoGuardado = localStorage.getItem("texto");
if(textoGuardado!=""){
        saludo.textContent=`Guardado:${textoGuardado}`;
}

btnGuardar.addEventListener("click",()=>{
    const texto = nombre.value;

    if(texto !=""){
        localStorage.setItem('texto',texto);
        saludo.textContent = `Guardado: ${texto}`;
    }
});

