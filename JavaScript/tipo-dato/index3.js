const mayoriaEdad = 18

function esMayorDeEdad(persona) {
  return persona.edad >= mayoriaEdad
}

const persona = {
  edad: 20,
}

console.log(esMayorDeEdad(persona))

const Persona = {
  nombre: 'Lucas',
  edad: 20,
  peso: 80,
  altura: 1.7,
}

//const mayoriaEdad = 18

// function esMayorDeEdad(Persona) {
//     if (Persona.edad >= mayoriaEdad) {
//         return true
//     } else {
//         return false
//     }
// }

const añoNacimiento = '1990'
const mayoriaEdad = 18

function añoMayorDeEdad(añoNacimiento, mayoriaEdad) {
  if (añoNacimiento >= mayoriaEdad) {
    return true
  } else {
    return false
  }
}
añoMayorDeEdad(añoNacimiento, mayoriaEdad)

const num = 5000

function verNum() {
  //
  console.log(num)
}

verNum(num)

const añoNac = '1990'

console.log(Number(añoNac))

console.log(typeof Number(añoNac))

console.log(typeof añoNac)

// quiero un objeto llamado Pepe que tenga los campos: nombre, carnet, alergico
// quiero una variable llamada mayoriaEdad

const Persona = {
  nombre: 'Pepe',
  apellido: 'Perez',
  edad: 30,
  carnet: 1234,
  alergicoVino: false,
}

// funcion mostrar datos:
function mostrarDatos(persona) {
  console.log(persona.nombre)
  console.log(persona.apellido)
  console.log(persona.edad)
  console.log(persona.carnet)
  console.log(persona.alergicoVino)
}
console.log(mostrarDatos(Persona))

const mayoriaEdad = 18

//definir una función que reciba como parametro un objeto persona y me diga si:
//- si puede beber vino
//- si puede comprar vino (hace falta coche)

function puedeBeberVino(Persona) {
  if (Persona.carnet === true) {
    console.log('Puede conducir')
  } else {
    console.log('No puede conducir')
  }
  if (Persona.edad >= mayoriaEdad && !Persona.alergicoVino) {
    console.log('Puede comprar vino')
  } else {
    console.log('No puede comprar vino')
  }
  if (Persona.edad >= mayoriaEdad) {
    console.log('Puede beber vino')
  } else {
    console.log('No puede beber vino')
  }
}
console.log(puedeBeberVino(Persona))
