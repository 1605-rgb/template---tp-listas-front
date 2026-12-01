/*
    Cargar comidas en memoria desde el JSON
*/
let comidas = [];
fetch('./data/comidas-extended.json')          // Ruta al archivo JSON
  .then(response => response.json())  // Convertir la respuesta en JSON
  .then(data => {                     // Aquí tienes acceso al JSON en formato de objeto JS
    console.log('Comidas cargadas desde JSON:');
    console.log('Comidas cargadas desde JSON:', data);    
    comidas = data;                   // Asignar el JSON a la variable comidas
    mostrarComidas(comidas);
    cargarOpcionesFiltros(); 
  })
  .catch(error => {                   // Manejo de errores al leer el archivo JSON
    console.error('Error al leer el archivo JSON:', error);
  });

  const comidaContainer = document.getElementById('comidaContainer');
 
  function mostrarComidas(lista = comidas) { 
        comidaContainer.innerHTML = "";
  
      lista.forEach ( comida =>  {
      comidaContainer.innerHTML += `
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
      ingredientes: ingredientes,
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
      const coincideCategoria = filtroCategoria.value === "" ||comida.categoria === filtroCategoria.value; 
      const coincideProvincia = filtroProvincia.value === "" ||comida.provincia.toString().includes(filtroProvincia.value);
           return coincideCategoria && coincideProvincia;
  }); 
   
   mostrarComidas(comidasFiltradas)
  }
  
  
  function buscar() {
    let texto = busqueda.value.toLowerCase();
    let comidasFiltradas = comidas.filter(comida => {
      return comida.nombre.toLowerCase().includes(texto) ||
             comida.provincia.toString().includes(texto) ||
             comida.categoria.toLowerCase().includes(texto); 
    });
     mostrarComidas(comidasFiltradas);
  }
    
  filtroCategoria.addEventListener("change", filtrar)
  filtroProvincia.addEventListener("change", filtrar)
  busqueda.addEventListener("input", buscar)

  function cargarOpcionesFiltros () {
    filtroCategoria.innerHTML= '<option value=""> Todas las Categorias </option> '
    filtroProvincia.innerHTML= '<option value=""> Todas las Provincias </option> '
    let listaCategorias= [];
    let listaProvincias= [];
  
         comidas.forEach(item => {
      if (!listaCategorias.includes(item.categoria)) {
          listaCategorias.push(item.categoria);
      }
      
      const provs = Array.isArray(item.provincia) ? item.provincia : [item.provincia];
    provs.forEach(prov => {
      if (prov && !listaProvincias.includes(prov)) {
        listaProvincias.push(prov);
      }
    });
  });

  listaCategorias.forEach(categoria =>{
  filtroCategoria.innerHTML += `<option value="${categoria}">${categoria}</option>`;
}); 

  listaProvincias.forEach(provincia => {
  filtroProvincia.innerHTML += `<option value="${provincia}">${provincia}</option>`;
 });
}

   

  

 
  
  
  
  
  
  
  
 

 
  