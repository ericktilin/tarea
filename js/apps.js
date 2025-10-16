let lista = document.getElementById("lista");
let tareas = localStorage.tareas ? localStorage.tareas.split("\n") : [];

function mostrar() {
  lista.innerHTML = "";
  tareas.forEach((t, i) => {
    let li = document.createElement("li");
    li.textContent = t.replace("|1", "").replace("|0", "");
    if (t.endsWith("|1")) li.classList.add("completa");
    li.onclick = () => {
      tareas[i] = t.endsWith("|1") ? t.replace("|1", "|0") : t.replace("|0", "|1");
      guardar();
    };
    lista.appendChild(li);
  });
}

function agregar() {
  let texto = document.getElementById("tarea").value.trim();
  if (!texto) return;
  tareas.push(texto + "|0");
  guardar();
  document.getElementById("tarea").value = "";
}

function guardar() {
  localStorage.tareas = tareas.join("\n");
  mostrar();
}

mostrar();
