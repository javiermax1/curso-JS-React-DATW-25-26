//document.addEventListener('click', enviar)
//seleccionamos via DOM el boton de enviar

const btnEnviar = document.querySelector('button')
//btnEnviar = document.querySelector('button')
//console.log(btnEnviar)

// todo junto con función anónima:
document.querySelector('button').addEventListener('click', function () {
  let nombre = document.querySelector('#nombre').value
  let edad = document.querySelector('#edad').value
  alert(`Nombre: ${nombre}, Edad: ${edad}`)
})

// // function enviar() {
// //   let nombre = document.querySelector('#nombre').value
// //   let edad = document.querySelector('#edad').value
// //   alert(`Nombre: ${nombre}, Edad: ${edad}`)
// // }
