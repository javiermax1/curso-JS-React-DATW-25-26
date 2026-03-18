let pesoPedro = 70
let alturaPedro = 1.7

//IMC = peso /altura^2
//const imc = pesoPersona / (alturaPersona * alturaPersona);

pesoPedro = 75
alturaPedro = 1.7

// muestro por pantalla los datos

console.log('El IMC de Pedro es: ' + pesoPedro / (alturaPedro * alturaPedro))

// calculo IMC de la persona
let imc = pesoPedro / (alturaPedro * alturaPedro)
console.log('El IMC de Pedro es: ' + imc)
// imprime con ´ y ${}

//muestro por pantalla los datos con interpolación
console.log(`El IMC de Pedro es: ${imc}`)

// Objeto
const Pedro = {
  peso: 80,
  altura: 1.7,
  //metodo para calcular el imc
  imc: function () {
    return this.peso / (this.altura * this.altura)
  },
}

const Maria = {
  peso: 60,
  altura: 1.7,
}

//ñadimos otras propiedades al objeto:
Pedro.direccion = 'Calle 1'
Maria.direccion = 'Calle 2'

//Esto da error:
// Pedro = {
//   peso: 80,
//   altura: 1.7,
//   direccion: 'Calle 1',}

Pedro.peso = 85

// .toFixed(2) redondea a 2 decimales
let imc1 = (Pedro.peso / (Pedro.altura * Pedro.altura)).toFixed(2)
let imc2 = (Maria.peso / (Maria.altura * Maria.altura)).toFixed(2)

console.log(
  `EL PESO DE PEDRO ES ${Pedro.peso} LA ALTURA DE PEDRO ES ${Pedro.altura} EL IMC DE PEDRO ES ${imc1}`
)
console.log(
  `EL PESO DE MARÍA ES ${Maria.peso} LA ALTURA DE MARIA ES ${Maria.altura} EL IMC DE MARÍA ES ${imc2}`
)

//dame una función que calcule el imc
// function calcularIMC(peso, altura) {
//   return peso / (altura * altura)
// }
