// obtener el botón de DOM con querySelector
// const btn = document.getElementById('btn');

const btn = document.querySelector('#btn')
console.log(btn)

// btn.addEventListener('click', () => {
//     fetch('https://jsonplaceholder.typicode.com/todos/1')
//         .then(response => response.json())
//         .then(json => console.log(json))
// })

// agrego un evento click al botón
btn.addEventListener('click', obtenerDatos)

function obtenerDatos() {
  // Pormesa asíncrona AJAX:
  const datos = fetch('https://jsonplaceholder.typicode.com/users')
  console.log(datos)

  // Respuesta de la promesa
  datos.then((response) => response.json()).then((json) => console.log(json))
}
