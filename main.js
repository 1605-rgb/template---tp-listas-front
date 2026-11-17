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

  const comidasContainer = document.getElementById('comidasContainer');
 
  function mostrarComidas(lista = comidas) { 
        comidasContainer.innerHTML = "";
  
      lista.forEach ( comida =>  {
      comidasContainer.innerHTML += `
         <article class="card">
        <h2>${comida.nombre}</h2>
        <p>${comida.provincia}</p>
        <span class="categoria">${comida.categoria}</span>
        <ul>
        ${comida.ingredientes.map(ingrediente => `<li>${ingrediente}</li>`).join('')}
        </ul>
      </article>
      `;
    }) ;
  }
 
  const agregarComidaForm = document.getElementById("agregarComidaForm");

  agregarComidaForm.addEventListener("submit", (event) => {
    event.preventDefault();
  
    const inputsIngredientes = document.querySelectorAll(".ingrediente");
    let ingredientes = [];
    inputsIngredientes.forEach(input => {
      if (input.value.trim() !== "") {
        ingredientes.push(input.value.trim());
      }
    });
  
    let nuevaComida = {
      nombre: event.target.nombre.value,
      categoria: event.target.categoria.value,
      ingredientes: ingredientes
      provincia: event.target.provincia.value.split(",")
    };
  
    comidas.push(nuevaComida);
    mostrarComidas(comidas);
    alert("Su comida fue guardada");
    event.target.reset();
  });
  const agregarIngredienteBtn = document.getElementById("agregarIngrediente");
  const ingredientesContainer = document.getElementById("contenedorIngredientes");
  
  agregarIngredienteBtn.addEventListener("click", () => {
    const nuevoInput = document.createElement("input");
    nuevoInput.type = "text";
    nuevoInput.className = "ingrediente";
    nuevoInput.placeholder = "Ingrediente";
    nuevoInput.required = true;
    ingredientesContainer.appendChild(nuevoInput);
  });
 
 
  const filtroCategoria = document.getElementById("filtroCategoria")
  const filtroProvincia = document.getElementById("filtroProvincia")
  const busqueda = document.getElementById("buscador")
  
  
   function filtrar() {
    let comidasFiltradas = comidas.filter(comida =>{
      return comida.categoria.includes(filtroCategoria.value)
            &&comida.provincia.includes(filtroCategoria.value)
  
   })
   
   mostrarComidas(comidasFiltradas)
  }
  
  
  function buscar() {
    let texto = busqueda.value.toLowerCase();
    let comidasFiltradas = comidas.filter(comida => {
      return comida.nombre.toLowerCase().includes(busqueda.value.toLowerCase) ||
            comida.provincia.toLowerCase().includes(busqueda.value.toLowerCase) ||
             comida.categoria.toLowerCase().includes(busqueda.value.toLowerCase); 
    });
  }
    mostrarComidas(comidasFiltradas);
   
  filtroCategoria.addEventListener("change", filtrar)
  filtroProvincia.addEventListener("change", filtrar)
  busqueda.addEventListener("input", buscar)

  function cargarOpcionesFiltros () { 
    filtrorCategoria.innerHTML= '<option value=""> Todas las Categorias </option> '
    filtrorProvincia.innerHTML= '<option value=""> Todas las Provincias </option> '
    let listaCategorias= []
    let listaProvincias= []
  
         comidas.forEach(item => <{
      if (!listaCategorias.includes(item.Categoria)) {
          listaCategorias.push(item.Categoria);
      }
      if (!listaProvincias.includes(item.Prorvincia)) {
          listaProvincias.push(item.Provincia)
      }
         }); 

  categorias.forEach(categoria =>{
  filtroCategoria.innerHTML += `<option value="categoria">{categoria}</option>`
}); 

  provincias.forEach(provincia => {
  filtroProvincia.innerHTML += `<option value="provincia">{provincia}</option>`;
});
  }


   

  

 
  
  
  
  
  
  
  
 

 
  