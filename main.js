/*
    Cargar comidas en memoria desde el JSON
*/
fetch('./data/comidas-extended.json')          // Ruta al archivo JSON
  .then(response => response.json())  // Convertir la respuesta en JSON
  .then(data => {                     // Aquí tienes acceso al JSON en formato de objeto JS
    console.log('Comidas cargadas desde JSON:');
    console.log(data);    
    comidas = data;                   // Asignar el JSON a la variable comidas
  })
  .catch(error => {                   // Manejo de errores al leer el archivo JSON
    console.error('Error al leer el archivo JSON:', error);
  });

let comidas = [];

  const container = document.getElementById('comidaContainer');
  function mostrarComidas(){
    comidas.forEach( comida => {
      comidasContainer.innerHTML +=
      `
      <article class="card">
        <h2>${comida.nombre}</h2>
        <p>${comida.provincia}</p>
        <span class="categoria">${comida.categoria}</span>
        <ul>
        ${comida.ingredientes.map(ingrediente => `<li>${ingrediente}</li>`).join('')}
        </ul>
      </article>
      `
    })
  }
  
  
  const agregarComidaForm = document.getElementById("agregarComidaForm")
 
  agregarComidaForm.addEventListener("submit", (event) => {
    alert("Su comida fue guardada");
    event.preventDefault()
 })
  const ingredientesinputs = document.querySelector
  let ingredientes = []

  ingredientesinputs.forEach (input = ) {
    ingredientes.push(input.value); 
  }
 
 
 
  let nuevaComida={
  nombre:event.target.nombre.value, 
  categoria:event.target.categoria.value, 
  ingredientes:event.target.ingrediente.value, 
  provincia:event.target.provincia.value.split(",")
}

comidas.push(nueva comida)
mostrarComidas(comidas)
  event.target.reset()



  const filtroCategoria = document.getElementById("filtroCategoria")
  const filtroCategoria = document.getElementById("filtroProvincia")
  const busqueda = document.getElementById("buscador")
  
  
   function filtrar() {
    let comidasFiltradas = comidas.filter(comida =>{
      return comida.categoria.includes(filtroCategoria.value)
            &&comida.provincia.includes(filtroCategoria.value)
  
   })
   
   mostrarComidas(comidasFiltradas)
  }
  
  
  function buscar() {
  let comidasFiltradas = comidas.filter(comida => {
  return comida.nombre.includes (busqueda.value.TolowerCase() 
   || ||    comida.provincia.tolowerCase().includes(busqueda.value.tolowerCase() )
    || ||        comida.categoria.tolowerCase().includes(busqueda.value.tolowerCase() )
  
  
  })
  mostrarComidas(comidasFiltradas)
  }
  filtroCategoria.addEventListener("change", filtrar)
  filtroProvincia.addEventListener("change", filtrar)
  busqueda.addEventListener("input", buscar)

  const agregarIngrediente8tn = document.getElementById("agregarIngrediente")
  const ingredientesContainer = document.querySelector(".contenedor-ingredientes")

  agregarIngrediente8tn. addEventListener("click", () => {

    ingredientesContainer. indexhtml += ' 
      <input type= "text" class= "ingrediente" placeholder = "Ingrediente" required 

  })

  function actualizarFiltros (){
   let categorias = []

   comidas.forEach(comida =>) {
    categorias.push(comida.categoria)
   }

  }
  
  
  
  
  
  
  
  
 

 
  